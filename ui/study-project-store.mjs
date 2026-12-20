// Same pure native format/ownership model is used in the reader and Node tests.
export function studyProjectModel(){
 const nativeFormat='adigunbible-study-v1',fileFormat='adigunbible-study-project-v1';
 function document(value){if(!value||value.format!==nativeFormat||Object.keys(value).length!==2||!Array.isArray(value.references)||value.references.length>10000||value.references.some(v=>typeof v!=='string'||!/^[^.]{1,60}\.\d{1,3}\.\d{1,3}$/.test(v)))throw Error('Unsupported or invalid study file.');return{format:nativeFormat,references:[...new Set(value.references)]}}
 function title(value){if(typeof value!=='string'||!value.trim()||value.trim().length>160)throw Error('Enter a project name (1–160 characters).');return value.trim()}
 function file(name,value){return{format:fileFormat,version:1,title:title(name),document:document(value)}}
 function parseFile(value){if(value?.format===nativeFormat)return{title:'',document:document(value)};if(!value||value.format!==fileFormat||value.version!==1||Object.keys(value).some(k=>!['format','version','title','document'].includes(k)))throw Error('Unsupported or invalid study file.');return file(value.title,value.document)}
 function current(scope){if(!scope||typeof scope.key!=='function'||scope.isCurrent?.()===false)throw Error('Account changed. Reopen this workspace.');return scope}
 function readDevice(storage,scope){const key=current(scope).key('projects'),raw=storage.getItem(key);if(!raw)return[];const items=JSON.parse(raw);if(!Array.isArray(items))throw Error('Device project list could not be read.');return items.map(item=>{if(typeof item.id!=='string'||!Number.isSafeInteger(item.revision)||item.revision<1)throw Error('Device project list could not be read.');return{...file(item.title,item.document),id:item.id,revision:item.revision,savedAt:item.savedAt}})}
 function saveDevice(storage,scope,project,{id,expectedRevision,now=new Date().toISOString(),newID}={}){current(scope);const payload=file(project.title,project.document),items=readDevice(storage,scope);let row;
  if(id){const index=items.findIndex(v=>v.id===id);if(index<0||items[index].revision!==expectedRevision)throw Error('Project changed. Reopen it before saving.');row={...payload,id,revision:expectedRevision+1,savedAt:now};items[index]=row}else{if(!newID)throw Error('Project identity unavailable.');row={...payload,id:newID,revision:1,savedAt:now};items.push(row)}
  current(scope);storage.setItem(scope.key('projects'),JSON.stringify(items));return row;
 }
 function removeDevice(storage,scope,id,expectedRevision){const items=readDevice(storage,scope),row=items.find(v=>v.id===id);if(!row||row.revision!==expectedRevision)throw Error('Project changed. Reopen it before deleting.');current(scope);storage.setItem(scope.key('projects'),JSON.stringify(items.filter(v=>v.id!==id)))}
 function filename(name){const value=title(name);if(/[<>:"/\\|?*\x00-\x1f]/u.test(value)||/[. ]$/.test(value)||/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(value))throw Error('Choose a file name without reserved characters or device names.');return value+'.json'}
 return Object.freeze({document,title,file,parseFile,readDevice,saveDevice,removeDevice,filename});
}
