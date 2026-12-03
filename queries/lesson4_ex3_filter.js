/**
 * COMP1842 - Web Programming 2 - Tutorial 8
 * Student: Vo Thanh Nhan | Student ID: GCS220181
 * Database: GCS220181
 * Collection: welsh_pubs
 * 
 * Lesson 4 Exercise 3 Query:
 * Find all pubs whose name contains 'snooker' (case-insensitive)
 * and whose local authority does NOT start with 'Caerphilly'.
 * Project specific fields and sort ascending by city.
 * Expected result: exactly 14 documents.
 */

// In Studio 3T:
// Tab: welsh_pubs
// Query: {"name": /.*snooker.*/i, "local_authority": {$not: /^Caerphilly.*/i}}
// Projection: {"fsa_id": 1, "name": 1, "address.city": 1, "local_authority": 1}
// Sort: {"address.city": 1}

db.welsh_pubs.find(
  {
    "name": { $regex: /.*snooker.*/i },
    "local_authority": { $not: /^Caerphilly.*/i }
  },
  {
    "fsa_id": 1,
    "name": 1,
    "address.city": 1,
    "local_authority": 1
  }
).sort({ "address.city": 1 });

