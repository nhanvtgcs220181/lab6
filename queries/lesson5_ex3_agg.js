/**
 * COMP1842 - Web Programming 2 - Tutorial 8
 * Student: Vo Thanh Nhan | Student ID: GCS220181
 * Database: GCS220181
 * Collection: welsh_pubs
 * 
 * Lesson 5 Exercise 3 Aggregation Pipeline:
 * Find all pubs whose name contains 'horse' (case-insensitive),
 * group them by local_authority, count occurrences, project clean columns,
 * and sort descending by amount.
 * Expected result: 16 groups (Powys: 9, Vale of Glamorgan: 7, Monmouthshire: 5, etc.)
 */

// In Studio 3T Aggregation Editor:
// Pipeline Stages:
// Stage 1 ($match):
//   { "name": /.*horse.*/i }
// Stage 2 ($group):
//   { "_id": { "local_authority": "$local_authority" }, "amount": { "$sum": 1 } }
// Stage 3 ($project):
//   { "_id": 0, "local_authority": "$_id.local_authority", "amount": 1 }
// Stage 4 ($sort):
//   { "amount": -1 }

db.welsh_pubs.aggregate([
  {
    $match: {
      "name": /.*horse.*/i
    }
  },
  {
    $group: {
      "_id": {
        "local_authority": "$local_authority"
      },
      "amount": {
        $sum: 1
      }
    }
  },
  {
    $project: {
      "_id": 0,
      "local_authority": "$_id.local_authority",
      "amount": 1
    }
  },
  {
    $sort: {
      "amount": -1
    }
  }
]);

