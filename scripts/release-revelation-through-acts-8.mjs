import {readFileSync,existsSync} from "node:fs";
import vm from "node:vm";
const pubvm=vm;
const actsNineThroughFourteen = [
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 9,
    "path": "Acts/chapter-9.js",
    "name": "actsChapterNine",
    "expected": 43
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 10,
    "path": "Acts/chapter-10.js",
    "name": "actsChapterTen",
    "expected": 48
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 11,
    "path": "Acts/chapter-11.js",
    "name": "actsChapterEleven",
    "expected": 30
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 12,
    "path": "Acts/chapter-12.js",
    "name": "actsChapterTwelve",
    "expected": 25
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 13,
    "path": "Acts/chapter-13.js",
    "name": "actsChapterThirteen",
    "expected": 52
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 14,
    "path": "Acts/chapter-14.js",
    "name": "actsChapterFourteen",
    "expected": 28
  }
];
export const actsNineThroughFourteenPaths = actsNineThroughFourteen.map(entry => entry.path);
const actsFifteenThroughTwentyEight = [
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 15,
    "path": "Acts/chapter-15.js",
    "name": "actsChapterFifteen",
    "expected": 41
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 16,
    "path": "Acts/chapter-16.js",
    "name": "actsChapterSixteen",
    "expected": 40
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 17,
    "path": "Acts/chapter-17.js",
    "name": "actsChapterSeventeen",
    "expected": 34
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 18,
    "path": "Acts/chapter-18.js",
    "name": "actsChapterEighteen",
    "expected": 28
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 19,
    "path": "Acts/chapter-19.js",
    "name": "actsChapterNineteen",
    "expected": 41
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 20,
    "path": "Acts/chapter-20.js",
    "name": "actsChapterTwenty",
    "expected": 38
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 21,
    "path": "Acts/chapter-21.js",
    "name": "actsChapterTwentyOne",
    "expected": 40
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 22,
    "path": "Acts/chapter-22.js",
    "name": "actsChapterTwentyTwo",
    "expected": 30
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 23,
    "path": "Acts/chapter-23.js",
    "name": "actsChapterTwentyThree",
    "expected": 35
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 24,
    "path": "Acts/chapter-24.js",
    "name": "actsChapterTwentyFour",
    "expected": 27
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 25,
    "path": "Acts/chapter-25.js",
    "name": "actsChapterTwentyFive",
    "expected": 27
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 26,
    "path": "Acts/chapter-26.js",
    "name": "actsChapterTwentySix",
    "expected": 32
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 27,
    "path": "Acts/chapter-27.js",
    "name": "actsChapterTwentySeven",
    "expected": 44
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 28,
    "path": "Acts/chapter-28.js",
    "name": "actsChapterTwentyEight",
    "expected": 31
  }
];
export const actsFifteenThroughTwentyEightPaths = actsFifteenThroughTwentyEight.map(entry => entry.path);
const johnRelease = [
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 14,
    "path": "John/chapter-14.js",
    "name": "johnChapterFourteen",
    "expected": 31
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 15,
    "path": "John/chapter-15.js",
    "name": "johnChapterFifteen",
    "expected": 27
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 16,
    "path": "John/chapter-16.js",
    "name": "johnChapterSixteen",
    "expected": 33
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 17,
    "path": "John/chapter-17.js",
    "name": "johnChapterSeventeen",
    "expected": 26
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 18,
    "path": "John/chapter-18.js",
    "name": "johnChapterEighteen",
    "expected": 40
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 19,
    "path": "John/chapter-19.js",
    "name": "johnChapterNineteen",
    "expected": 42
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 20,
    "path": "John/chapter-20.js",
    "name": "johnChapterTwenty",
    "expected": 31
  },
  {
    "code": "JHN",
    "book": "John",
    "count": 21,
    "position": "43",
    "number": 21,
    "path": "John/chapter-21.js",
    "name": "johnChapterTwentyOne",
    "expected": 25
  }
];
export const johnReleasePaths = johnRelease.map(entry => entry.path);
const entries = [
  ...johnRelease,
  ...actsFifteenThroughTwentyEight,
  ...actsNineThroughFourteen,
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 1,
    "path": "Acts/chapter-1.js",
    "name": "actsChapterOne",
    "expected": 26
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 2,
    "path": "Acts/chapter-2.js",
    "name": "actsChapterTwo",
    "expected": 47
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 3,
    "path": "Acts/chapter-3.js",
    "name": "actsChapterThree",
    "expected": 26
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 4,
    "path": "Acts/chapter-4.js",
    "name": "actsChapterFour",
    "expected": 37
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 5,
    "path": "Acts/chapter-5.js",
    "name": "actsChapterFive",
    "expected": 42
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 6,
    "path": "Acts/chapter-6.js",
    "name": "actsChapterSix",
    "expected": 15
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 7,
    "path": "Acts/chapter-7.js",
    "name": "actsChapterSeven",
    "expected": 60
  },
  {
    "code": "ACT",
    "book": "Acts",
    "count": 28,
    "position": "44",
    "number": 8,
    "path": "Acts/chapter-8.js",
    "name": "actsChapterEight",
    "expected": 40
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 1,
    "path": "Romans/chapter-1.js",
    "name": "romansChapterOne",
    "expected": 32
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 2,
    "path": "Romans/chapter-2.js",
    "name": "romansChapterTwo",
    "expected": 29
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 3,
    "path": "Romans/chapter-3.js",
    "name": "romansChapterThree",
    "expected": 31
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 4,
    "path": "Romans/chapter-4.js",
    "name": "romansChapterFour",
    "expected": 25
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 5,
    "path": "Romans/chapter-5.js",
    "name": "romansChapterFive",
    "expected": 21
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 6,
    "path": "Romans/chapter-6.js",
    "name": "romansChapterSix",
    "expected": 23
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 7,
    "path": "Romans/chapter-7.js",
    "name": "romansChapterSeven",
    "expected": 25
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 8,
    "path": "Romans/chapter-8.js",
    "name": "romansChapterEight",
    "expected": 39
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 9,
    "path": "Romans/chapter-9.js",
    "name": "romansChapterNine",
    "expected": 33
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 10,
    "path": "Romans/chapter-10.js",
    "name": "romansChapterTen",
    "expected": 21
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 11,
    "path": "Romans/chapter-11.js",
    "name": "romansChapterEleven",
    "expected": 36
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 12,
    "path": "Romans/chapter-12.js",
    "name": "romansChapterTwelve",
    "expected": 21
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 13,
    "path": "Romans/chapter-13.js",
    "name": "romansChapterThirteen",
    "expected": 14
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 14,
    "path": "Romans/chapter-14.js",
    "name": "romansChapterFourteen",
    "expected": 23
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 15,
    "path": "Romans/chapter-15.js",
    "name": "romansChapterFifteen",
    "expected": 33
  },
  {
    "code": "ROM",
    "book": "Romans",
    "count": 16,
    "position": "45",
    "number": 16,
    "path": "Romans/chapter-16.js",
    "name": "romansChapterSixteen",
    "expected": 27
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 1,
    "path": "1 Corinthians/chapter-1.js",
    "name": "firstCorinthiansChapterOne",
    "expected": 31
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 2,
    "path": "1 Corinthians/chapter-2.js",
    "name": "firstCorinthiansChapterTwo",
    "expected": 16
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 3,
    "path": "1 Corinthians/chapter-3.js",
    "name": "firstCorinthiansChapterThree",
    "expected": 23
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 4,
    "path": "1 Corinthians/chapter-4.js",
    "name": "firstCorinthiansChapterFour",
    "expected": 21
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 5,
    "path": "1 Corinthians/chapter-5.js",
    "name": "firstCorinthiansChapterFive",
    "expected": 13
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 6,
    "path": "1 Corinthians/chapter-6.js",
    "name": "firstCorinthiansChapterSix",
    "expected": 20
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 7,
    "path": "1 Corinthians/chapter-7.js",
    "name": "firstCorinthiansChapterSeven",
    "expected": 40
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 8,
    "path": "1 Corinthians/chapter-8.js",
    "name": "firstCorinthiansChapterEight",
    "expected": 13
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 9,
    "path": "1 Corinthians/chapter-9.js",
    "name": "firstCorinthiansChapterNine",
    "expected": 27
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 10,
    "path": "1 Corinthians/chapter-10.js",
    "name": "firstCorinthiansChapterTen",
    "expected": 33
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 11,
    "path": "1 Corinthians/chapter-11.js",
    "name": "firstCorinthiansChapterEleven",
    "expected": 34
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 12,
    "path": "1 Corinthians/chapter-12.js",
    "name": "firstCorinthiansChapterTwelve",
    "expected": 31
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 13,
    "path": "1 Corinthians/chapter-13.js",
    "name": "firstCorinthiansChapterThirteen",
    "expected": 13
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 14,
    "path": "1 Corinthians/chapter-14.js",
    "name": "firstCorinthiansChapterFourteen",
    "expected": 40
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 15,
    "path": "1 Corinthians/chapter-15.js",
    "name": "firstCorinthiansChapterFifteen",
    "expected": 58
  },
  {
    "code": "1CO",
    "book": "1 Corinthians",
    "count": 16,
    "position": "46",
    "number": 16,
    "path": "1 Corinthians/chapter-16.js",
    "name": "firstCorinthiansChapterSixteen",
    "expected": 24
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 1,
    "path": "2 Corinthians/chapter-1.js",
    "name": "secondCorinthiansChapterOne",
    "expected": 24
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 2,
    "path": "2 Corinthians/chapter-2.js",
    "name": "secondCorinthiansChapterTwo",
    "expected": 17
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 3,
    "path": "2 Corinthians/chapter-3.js",
    "name": "secondCorinthiansChapterThree",
    "expected": 18
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 4,
    "path": "2 Corinthians/chapter-4.js",
    "name": "secondCorinthiansChapterFour",
    "expected": 18
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 5,
    "path": "2 Corinthians/chapter-5.js",
    "name": "secondCorinthiansChapterFive",
    "expected": 21
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 6,
    "path": "2 Corinthians/chapter-6.js",
    "name": "secondCorinthiansChapterSix",
    "expected": 18
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 7,
    "path": "2 Corinthians/chapter-7.js",
    "name": "secondCorinthiansChapterSeven",
    "expected": 16
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 8,
    "path": "2 Corinthians/chapter-8.js",
    "name": "secondCorinthiansChapterEight",
    "expected": 24
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 9,
    "path": "2 Corinthians/chapter-9.js",
    "name": "secondCorinthiansChapterNine",
    "expected": 15
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 10,
    "path": "2 Corinthians/chapter-10.js",
    "name": "secondCorinthiansChapterTen",
    "expected": 18
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 11,
    "path": "2 Corinthians/chapter-11.js",
    "name": "secondCorinthiansChapterEleven",
    "expected": 33
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 12,
    "path": "2 Corinthians/chapter-12.js",
    "name": "secondCorinthiansChapterTwelve",
    "expected": 21
  },
  {
    "code": "2CO",
    "book": "2 Corinthians",
    "count": 13,
    "position": "47",
    "number": 13,
    "path": "2 Corinthians/chapter-13.js",
    "name": "secondCorinthiansChapterThirteen",
    "expected": 14
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 1,
    "path": "Galatians/chapter-1.js",
    "name": "galatiansChapterOne",
    "expected": 24
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 2,
    "path": "Galatians/chapter-2.js",
    "name": "galatiansChapterTwo",
    "expected": 21
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 3,
    "path": "Galatians/chapter-3.js",
    "name": "galatiansChapterThree",
    "expected": 29
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 4,
    "path": "Galatians/chapter-4.js",
    "name": "galatiansChapterFour",
    "expected": 31
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 5,
    "path": "Galatians/chapter-5.js",
    "name": "galatiansChapterFive",
    "expected": 26
  },
  {
    "code": "GAL",
    "book": "Galatians",
    "count": 6,
    "position": "48",
    "number": 6,
    "path": "Galatians/chapter-6.js",
    "name": "galatiansChapterSix",
    "expected": 18
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 1,
    "path": "Ephesians/chapter-1.js",
    "name": "ephesiansChapterOne",
    "expected": 23
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 2,
    "path": "Ephesians/chapter-2.js",
    "name": "ephesiansChapterTwo",
    "expected": 22
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 3,
    "path": "Ephesians/chapter-3.js",
    "name": "ephesiansChapterThree",
    "expected": 21
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 4,
    "path": "Ephesians/chapter-4.js",
    "name": "ephesiansChapterFour",
    "expected": 32
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 5,
    "path": "Ephesians/chapter-5.js",
    "name": "ephesiansChapterFive",
    "expected": 33
  },
  {
    "code": "EPH",
    "book": "Ephesians",
    "count": 6,
    "position": "49",
    "number": 6,
    "path": "Ephesians/chapter-6.js",
    "name": "ephesiansChapterSix",
    "expected": 24
  },
  {
    "code": "PHP",
    "book": "Philippians",
    "count": 4,
    "position": "50",
    "number": 1,
    "path": "Philippians/chapter-1.js",
    "name": "philippiansChapterOne",
    "expected": 30
  },
  {
    "code": "PHP",
    "book": "Philippians",
    "count": 4,
    "position": "50",
    "number": 2,
    "path": "Philippians/chapter-2.js",
    "name": "philippiansChapterTwo",
    "expected": 30
  },
  {
    "code": "PHP",
    "book": "Philippians",
    "count": 4,
    "position": "50",
    "number": 3,
    "path": "Philippians/chapter-3.js",
    "name": "philippiansChapterThree",
    "expected": 21
  },
  {
    "code": "PHP",
    "book": "Philippians",
    "count": 4,
    "position": "50",
    "number": 4,
    "path": "Philippians/chapter-4.js",
    "name": "philippiansChapterFour",
    "expected": 23
  },
  {
    "code": "COL",
    "book": "Colossians",
    "count": 4,
    "position": "51",
    "number": 1,
    "path": "Colossians/chapter-1.js",
    "name": "colossiansChapterOne",
    "expected": 29
  },
  {
    "code": "COL",
    "book": "Colossians",
    "count": 4,
    "position": "51",
    "number": 2,
    "path": "Colossians/chapter-2.js",
    "name": "colossiansChapterTwo",
    "expected": 23
  },
  {
    "code": "COL",
    "book": "Colossians",
    "count": 4,
    "position": "51",
    "number": 3,
    "path": "Colossians/chapter-3.js",
    "name": "colossiansChapterThree",
    "expected": 25
  },
  {
    "code": "COL",
    "book": "Colossians",
    "count": 4,
    "position": "51",
    "number": 4,
    "path": "Colossians/chapter-4.js",
    "name": "colossiansChapterFour",
    "expected": 18
  },
  {
    "code": "1TH",
    "book": "1 Thessalonians",
    "count": 5,
    "position": "52",
    "number": 1,
    "path": "1 Thessalonians/chapter-1.js",
    "name": "firstThessaloniansChapterOne",
    "expected": 10
  },
  {
    "code": "1TH",
    "book": "1 Thessalonians",
    "count": 5,
    "position": "52",
    "number": 2,
    "path": "1 Thessalonians/chapter-2.js",
    "name": "firstThessaloniansChapterTwo",
    "expected": 20
  },
  {
    "code": "1TH",
    "book": "1 Thessalonians",
    "count": 5,
    "position": "52",
    "number": 3,
    "path": "1 Thessalonians/chapter-3.js",
    "name": "firstThessaloniansChapterThree",
    "expected": 13
  },
  {
    "code": "1TH",
    "book": "1 Thessalonians",
    "count": 5,
    "position": "52",
    "number": 4,
    "path": "1 Thessalonians/chapter-4.js",
    "name": "firstThessaloniansChapterFour",
    "expected": 18
  },
  {
    "code": "1TH",
    "book": "1 Thessalonians",
    "count": 5,
    "position": "52",
    "number": 5,
    "path": "1 Thessalonians/chapter-5.js",
    "name": "firstThessaloniansChapterFive",
    "expected": 28
  },
  {
    "code": "2TH",
    "book": "2 Thessalonians",
    "count": 3,
    "position": "53",
    "number": 1,
    "path": "2 Thessalonians/chapter-1.js",
    "name": "secondThessaloniansChapterOne",
    "expected": 12
  },
  {
    "code": "2TH",
    "book": "2 Thessalonians",
    "count": 3,
    "position": "53",
    "number": 2,
    "path": "2 Thessalonians/chapter-2.js",
    "name": "secondThessaloniansChapterTwo",
    "expected": 17
  },
  {
    "code": "2TH",
    "book": "2 Thessalonians",
    "count": 3,
    "position": "53",
    "number": 3,
    "path": "2 Thessalonians/chapter-3.js",
    "name": "secondThessaloniansChapterThree",
    "expected": 18
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 1,
    "path": "1 Timothy/chapter-1.js",
    "name": "firstTimothyChapterOne",
    "expected": 20
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 2,
    "path": "1 Timothy/chapter-2.js",
    "name": "firstTimothyChapterTwo",
    "expected": 15
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 3,
    "path": "1 Timothy/chapter-3.js",
    "name": "firstTimothyChapterThree",
    "expected": 16
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 4,
    "path": "1 Timothy/chapter-4.js",
    "name": "firstTimothyChapterFour",
    "expected": 16
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 5,
    "path": "1 Timothy/chapter-5.js",
    "name": "firstTimothyChapterFive",
    "expected": 25
  },
  {
    "code": "1TI",
    "book": "1 Timothy",
    "count": 6,
    "position": "54",
    "number": 6,
    "path": "1 Timothy/chapter-6.js",
    "name": "firstTimothyChapterSix",
    "expected": 21
  },
  {
    "code": "2TI",
    "book": "2 Timothy",
    "count": 4,
    "position": "55",
    "number": 1,
    "path": "2 Timothy/chapter-1.js",
    "name": "secondTimothyChapterOne",
    "expected": 18
  },
  {
    "code": "2TI",
    "book": "2 Timothy",
    "count": 4,
    "position": "55",
    "number": 2,
    "path": "2 Timothy/chapter-2.js",
    "name": "secondTimothyChapterTwo",
    "expected": 26
  },
  {
    "code": "2TI",
    "book": "2 Timothy",
    "count": 4,
    "position": "55",
    "number": 3,
    "path": "2 Timothy/chapter-3.js",
    "name": "secondTimothyChapterThree",
    "expected": 17
  },
  {
    "code": "2TI",
    "book": "2 Timothy",
    "count": 4,
    "position": "55",
    "number": 4,
    "path": "2 Timothy/chapter-4.js",
    "name": "secondTimothyChapterFour",
    "expected": 22
  },
  {
    "code": "TIT",
    "book": "Titus",
    "count": 3,
    "position": "56",
    "number": 1,
    "path": "Titus/chapter-1.js",
    "name": "titusChapterOne",
    "expected": 16
  },
  {
    "code": "TIT",
    "book": "Titus",
    "count": 3,
    "position": "56",
    "number": 2,
    "path": "Titus/chapter-2.js",
    "name": "titusChapterTwo",
    "expected": 15
  },
  {
    "code": "TIT",
    "book": "Titus",
    "count": 3,
    "position": "56",
    "number": 3,
    "path": "Titus/chapter-3.js",
    "name": "titusChapterThree",
    "expected": 15
  },
  {
    "code": "PHM",
    "book": "Philemon",
    "count": 1,
    "position": "57",
    "number": 1,
    "path": "Philemon/chapter-1.js",
    "name": "philemonChapterOne",
    "expected": 25
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 1,
    "path": "Hebrews/chapter-1.js",
    "name": "hebrewsChapterOne",
    "expected": 14
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 2,
    "path": "Hebrews/chapter-2.js",
    "name": "hebrewsChapterTwo",
    "expected": 18
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 3,
    "path": "Hebrews/chapter-3.js",
    "name": "hebrewsChapterThree",
    "expected": 19
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 4,
    "path": "Hebrews/chapter-4.js",
    "name": "hebrewsChapterFour",
    "expected": 16
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 5,
    "path": "Hebrews/chapter-5.js",
    "name": "hebrewsChapterFive",
    "expected": 14
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 6,
    "path": "Hebrews/chapter-6.js",
    "name": "hebrewsChapterSix",
    "expected": 20
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 7,
    "path": "Hebrews/chapter-7.js",
    "name": "hebrewsChapterSeven",
    "expected": 28
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 8,
    "path": "Hebrews/chapter-8.js",
    "name": "hebrewsChapterEight",
    "expected": 13
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 9,
    "path": "Hebrews/chapter-9.js",
    "name": "hebrewsChapterNine",
    "expected": 28
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 10,
    "path": "Hebrews/chapter-10.js",
    "name": "hebrewsChapterTen",
    "expected": 39
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 11,
    "path": "Hebrews/chapter-11.js",
    "name": "hebrewsChapterEleven",
    "expected": 40
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 12,
    "path": "Hebrews/chapter-12.js",
    "name": "hebrewsChapterTwelve",
    "expected": 29
  },
  {
    "code": "HEB",
    "book": "Hebrews",
    "count": 13,
    "position": "58",
    "number": 13,
    "path": "Hebrews/chapter-13.js",
    "name": "hebrewsChapterThirteen",
    "expected": 25
  },
  {
    "code": "JAS",
    "book": "James",
    "count": 5,
    "position": "59",
    "number": 1,
    "path": "James/chapter-1.js",
    "name": "jamesChapterOne",
    "expected": 27
  },
  {
    "code": "JAS",
    "book": "James",
    "count": 5,
    "position": "59",
    "number": 2,
    "path": "James/chapter-2.js",
    "name": "jamesChapterTwo",
    "expected": 26
  },
  {
    "code": "JAS",
    "book": "James",
    "count": 5,
    "position": "59",
    "number": 3,
    "path": "James/chapter-3.js",
    "name": "jamesChapterThree",
    "expected": 18
  },
  {
    "code": "JAS",
    "book": "James",
    "count": 5,
    "position": "59",
    "number": 4,
    "path": "James/chapter-4.js",
    "name": "jamesChapterFour",
    "expected": 17
  },
  {
    "code": "JAS",
    "book": "James",
    "count": 5,
    "position": "59",
    "number": 5,
    "path": "James/chapter-5.js",
    "name": "jamesChapterFive",
    "expected": 20
  },
  {
    "code": "1PE",
    "book": "1 Peter",
    "count": 5,
    "position": "60",
    "number": 1,
    "path": "1 Peter/chapter-1.js",
    "name": "firstPeterChapterOne",
    "expected": 25
  },
  {
    "code": "1PE",
    "book": "1 Peter",
    "count": 5,
    "position": "60",
    "number": 2,
    "path": "1 Peter/chapter-2.js",
    "name": "firstPeterChapterTwo",
    "expected": 25
  },
  {
    "code": "1PE",
    "book": "1 Peter",
    "count": 5,
    "position": "60",
    "number": 3,
    "path": "1 Peter/chapter-3.js",
    "name": "firstPeterChapterThree",
    "expected": 22
  },
  {
    "code": "1PE",
    "book": "1 Peter",
    "count": 5,
    "position": "60",
    "number": 4,
    "path": "1 Peter/chapter-4.js",
    "name": "firstPeterChapterFour",
    "expected": 19
  },
  {
    "code": "1PE",
    "book": "1 Peter",
    "count": 5,
    "position": "60",
    "number": 5,
    "path": "1 Peter/chapter-5.js",
    "name": "firstPeterChapterFive",
    "expected": 14
  },
  {
    "code": "2PE",
    "book": "2 Peter",
    "count": 3,
    "position": "61",
    "number": 1,
    "path": "2 Peter/chapter-1.js",
    "name": "secondPeterChapterOne",
    "expected": 21
  },
  {
    "code": "2PE",
    "book": "2 Peter",
    "count": 3,
    "position": "61",
    "number": 2,
    "path": "2 Peter/chapter-2.js",
    "name": "secondPeterChapterTwo",
    "expected": 22
  },
  {
    "code": "2PE",
    "book": "2 Peter",
    "count": 3,
    "position": "61",
    "number": 3,
    "path": "2 Peter/chapter-3.js",
    "name": "secondPeterChapterThree",
    "expected": 18
  },
  {
    "code": "1JN",
    "book": "1 John",
    "count": 5,
    "position": "62",
    "number": 1,
    "path": "1 John/chapter-1.js",
    "name": "firstJohnChapterOne",
    "expected": 10
  },
  {
    "code": "1JN",
    "book": "1 John",
    "count": 5,
    "position": "62",
    "number": 2,
    "path": "1 John/chapter-2.js",
    "name": "firstJohnChapterTwo",
    "expected": 29
  },
  {
    "code": "1JN",
    "book": "1 John",
    "count": 5,
    "position": "62",
    "number": 3,
    "path": "1 John/chapter-3.js",
    "name": "firstJohnChapterThree",
    "expected": 24
  },
  {
    "code": "1JN",
    "book": "1 John",
    "count": 5,
    "position": "62",
    "number": 4,
    "path": "1 John/chapter-4.js",
    "name": "firstJohnChapterFour",
    "expected": 21
  },
  {
    "code": "1JN",
    "book": "1 John",
    "count": 5,
    "position": "62",
    "number": 5,
    "path": "1 John/chapter-5.js",
    "name": "firstJohnChapterFive",
    "expected": 21
  },
  {
    "code": "2JN",
    "book": "2 John",
    "count": 1,
    "position": "63",
    "number": 1,
    "path": "2 John/chapter-1.js",
    "name": "secondJohnChapterOne",
    "expected": 13
  },
  {
    "code": "3JN",
    "book": "3 John",
    "count": 1,
    "position": "64",
    "number": 1,
    "path": "3 John/chapter-1.js",
    "name": "thirdJohnChapterOne",
    "expected": 14
  },
  {
    "code": "JUD",
    "book": "Jude",
    "count": 1,
    "position": "65",
    "number": 1,
    "path": "Jude/chapter-1.js",
    "name": "judeChapterOne",
    "expected": 25
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 1,
    "path": "Revelation/chapter-1.js",
    "name": "revelationChapterOne",
    "expected": 20
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 2,
    "path": "Revelation/chapter-2.js",
    "name": "revelationChapterTwo",
    "expected": 29
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 3,
    "path": "Revelation/chapter-3.js",
    "name": "revelationChapterThree",
    "expected": 22
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 4,
    "path": "Revelation/chapter-4.js",
    "name": "revelationChapterFour",
    "expected": 11
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 5,
    "path": "Revelation/chapter-5.js",
    "name": "revelationChapterFive",
    "expected": 14
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 6,
    "path": "Revelation/chapter-6.js",
    "name": "revelationChapterSix",
    "expected": 17
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 7,
    "path": "Revelation/chapter-7.js",
    "name": "revelationChapterSeven",
    "expected": 17
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 8,
    "path": "Revelation/chapter-8.js",
    "name": "revelationChapterEight",
    "expected": 13
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 9,
    "path": "Revelation/chapter-9.js",
    "name": "revelationChapterNine",
    "expected": 21
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 10,
    "path": "Revelation/chapter-10.js",
    "name": "revelationChapterTen",
    "expected": 11
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 11,
    "path": "Revelation/chapter-11.js",
    "name": "revelationChapterEleven",
    "expected": 19
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 12,
    "path": "Revelation/chapter-12.js",
    "name": "revelationChapterTwelve",
    "expected": 17
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 13,
    "path": "Revelation/chapter-13.js",
    "name": "revelationChapterThirteen",
    "expected": 18
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 14,
    "path": "Revelation/chapter-14.js",
    "name": "revelationChapterFourteen",
    "expected": 20
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 15,
    "path": "Revelation/chapter-15.js",
    "name": "revelationChapterFifteen",
    "expected": 8
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 16,
    "path": "Revelation/chapter-16.js",
    "name": "revelationChapterSixteen",
    "expected": 21
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 17,
    "path": "Revelation/chapter-17.js",
    "name": "revelationChapterSeventeen",
    "expected": 18
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 18,
    "path": "Revelation/chapter-18.js",
    "name": "revelationChapterEighteen",
    "expected": 24
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 19,
    "path": "Revelation/chapter-19.js",
    "name": "revelationChapterNineteen",
    "expected": 21
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 20,
    "path": "Revelation/chapter-20.js",
    "name": "revelationChapterTwenty",
    "expected": 15
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 21,
    "path": "Revelation/chapter-21.js",
    "name": "revelationChapterTwentyOne",
    "expected": 27
  },
  {
    "code": "REV",
    "book": "Revelation",
    "count": 22,
    "position": "66",
    "number": 22,
    "path": "Revelation/chapter-22.js",
    "name": "revelationChapterTwentyTwo",
    "expected": 21
  }
];
const audit=(entries,sources,renderer)=>{const render=pubvm.runInNewContext(renderer+'\nrenderMatthewVerse');const esc=s=>s.replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);const palette=/(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/gu;const issues=[];let words=0;for(const e of entries){const d=pubvm.runInNewContext(sources.get(e.path)+'\n'+e.name);for(const x of d.verses){const spans=[...render(x,esc).matchAll(/<span class="verse-gloss" title="([^"]*)" lang="([^"]*)" dir="auto">([^<]*)<\/span>/g)];for(const [term,m,l] of x.glosses){const i=spans.findIndex(s=>s[1]===esc(m)&&s[2]===l&&s[3].replace(palette,'')===esc(term));if(i<0)issues.push([e.path,x.number,'gloss',term]);else spans.splice(i,1);}for(const t of x.text.matchAll(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu)){words++;if(!/^(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/u.test(x.text.slice(t.index+t[0].length)))issues.push([e.path,x.number,'emoji',t[0]]);}}}return {words,issues};};
export function auditBatch(reader){
 const sources=new Map();
 for(const e of entries){
  if(!reader.includes('<script src="'+e.path+'"></script>')||!reader.includes(e.number+":"+e.name))throw Error("Missing reader registration for "+e.path);
  const source=readFileSync(e.path,"utf8"); sources.set(e.path,source);
  const d=vm.runInNewContext(source+"\n"+e.name);
  if(d.book!==e.book||d.chapter!==e.number||d.verses.length!==e.expected||!d.verses.every((v,i)=>v.number===i+1))throw Error("Chapter/verse mismatch in "+e.path);
  const totals=new Map();
  for(const v of d.verses){
   const counts=new Map();
   for(const [term,meaning,lang] of v.glosses){if(!term||!meaning||!lang)throw Error("Incomplete gloss");counts.set(lang,(counts.get(lang)??0)+1);totals.set(lang,(totals.get(lang)??0)+1);}
   if(["pcm","yo","de","he"].some(l=>(counts.get(l)??0)<4))throw Error("Per-verse language coverage: "+e.path+":"+v.number);
  }
  const core=["pcm","yo","de","he","fr","ig","ha","jam"];
  if(core.slice(4).some(l=>(totals.get(l)??0)<4)||[...totals.keys()].filter(l=>!core.includes(l)).length<2)throw Error("Chapter language coverage: "+e.path);
 }
 const result=audit(entries,sources,readFileSync("Matthew/render-verse.js","utf8"));
 if(result.issues.length)throw Error(JSON.stringify(result.issues.slice(0,16)));
 console.log("PASS batch: "+entries.length+" chapters and "+entries.reduce((sum,e)=>sum+e.expected,0)+" verses");
}
export const batchPaths=entries.map(e=>e.path);
