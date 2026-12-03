# Academic Report: NoSQL Architecture and MongoDB Paradigm
**Course:** COMP1842 – Web Programming 2  
**Tutorial:** Tutorial 8 (Week 6) – Introduction to MongoDB  
**Student Name:** Vo Thanh Nhan  
**Student ID:** GCS220181  
**Database Name:** GCS220181  

---

## 1. Theoretical Analysis of NoSQL and MongoDB (200–300 Words)

In contemporary data-intensive engineering, Non-Relational (NoSQL) database management systems represent a foundational departure from traditional relational architectures governed by Edgar F. Codd’s relational model and rigid Structured Query Language (SQL) constraints. Whereas relational databases enforce strict tabular schemas, foreign-key relational integrity, and vertical scalability, MongoDB—the archetypal document-oriented NoSQL engine—leverages a distributed, schema-flexible paradigm that stores semi-structured data in Binary JSON (BSON) format (Chodorow, 2013).

The primary architectural advantage of MongoDB lies in its document model, wherein hierarchical and nested data structures (such as embedded sub-documents and multi-valued arrays) reside within atomic document boundaries. This co-location drastically mitigates the high computational overhead incurred by multi-table relational joins, facilitating optimal read and write throughput for modern web applications. Furthermore, MongoDB resolves the constraints of the CAP theorem by prioritizing consistency and partition tolerance while providing horizontal elasticity through automated data sharding and replica sets (Banker et al., 2016). 

Complementing transactional capabilities, MongoDB provides an expressive Aggregation Framework that functions as an Extract-Transform-Load (ETL) pipeline. As demonstrated in this laboratory, complex multi-stage analytical queries—such as matching patterns via regular expressions, grouping categorical keys, dynamically projecting schemas, and sorting aggregations—are processed natively at server execution level with high parallel efficiency. Consequently, MongoDB synthesizes schema versatility with scalable distributed indexing, establishing an indispensable computational infrastructure for agile web platforms.

### References
* Banker, K., Bakkum, P., Verch, S., Garrett, D. and Hawkins, T. (2016) *MongoDB in Action: Covers MongoDB version 3.0*. 2nd edn. Shelter Island, NY: Manning Publications.
* Chodorow, K. (2013) *MongoDB: The Definitive Guide: Powerful and Scalable Data Storage*. 2nd edn. Sebastopol, CA: O’Reilly Media.

---

## 2. Practical Assessment Walkthrough & Screenshot Evidence Guide

According to the COMP1842 Tutorial 8 specification, the following four tasks must be completed inside Studio 3T and appended to the assessment report with the student database `GCS220181`:

### Screenshot 1: End of Lesson 4 Exercise 1 – Collection Import
* **Objective:** Import dataset `welsh_pubs.json` into collection `welsh_pubs` inside database `GCS220181`.
* **Execution in Studio 3T:**
  1. Expand connection `mongo.cms.gre.ac.uk:27017` (or your MongoDB cluster).
  2. Locate database named **`GCS220181`** on the left navigation panel.
  3. Right-click on **Collections** -> choose **Import** -> select **JSON**.
  4. Choose `lab6/data/welsh_pubs.json` -> Target collection name: `welsh_pubs`.
  5. Open collection `welsh_pubs` in Table View.
* **Verification:** The left panel clearly displays database `GCS220181`, sub-collection `welsh_pubs`, and the center tab displays imported records.

### Screenshot 2: End of Lesson 4 Exercise 3 – Filtering & Projection (14 Documents)
* **Objective:** Query Welsh pubs containing "snooker" in their name, excluding those located in "Caerphilly", projecting fsa_id, name, address.city, and local_authority, sorted ascending by city.
* **Studio 3T Query Settings:**
  * **Query:** `{"name": /.*snooker.*/i, "local_authority": {$not: /^Caerphilly.*/i}}`
  * **Projection:** `{"fsa_id": 1, "name": 1, "address.city": 1, "local_authority": 1}`
  * **Sort:** `{"address.city": 1}`
* **Verification:** Bottom status bar explicitly indicates: **"Documents 1 to 14"** (14 documents total).
  * Document #1: *Cue Snooker Club* (Aberdare, Rhondda Cynon Taf)
  * Document #2: *Cues Snooker Club* (Abergele, Conwy)
  * ...
  * Document #14: *Mark Williams Snooker Club* (Tredegar, Blaenau Gwent)

### Screenshot 3: End of Lesson 5 Exercise 3 – Aggregation Pipeline
* **Objective:** Aggregate all pubs matching "horse", grouped by local authority, counting frequency, projecting clean fields, and sorting descending by count.
* **Pipeline Stages in Studio 3T Aggregation Editor:**
  1. **`$match`**: `{ "name": /.*horse.*/i }`
  2. **`$group`**: `{ "_id": { "local_authority": "$local_authority" }, "amount": { "$sum": 1 } }`
  3. **`$project`**: `{ "_id": 0, "local_authority": "$_id.local_authority", "amount": 1 }`
  4. **`$sort`**: `{ "amount": -1 }`
* **Verification:** Pipeline output table displays a list of local authorities sorted by the `amount` column:
  * Powys: 9
  * Vale of Glamorgan: 7
  * Monmouthshire: 5
  * Carmarthenshire / Bridgend / Pembrokeshire / Wrexham: 3 each
  * Blaenau Gwent / Newport: 2 each
  * Torfaen, Merthyr Tydfil, Ceredigion, Cardiff, Rhondda Cynon Taf, Caerphilly, Conwy: 1 each
  * Total: 16 groups.

### Screenshot 4: End of Lesson 6 Exercise 2 – Scottish Pubs Export
* **Objective:** Filter pubs located in Scotland from `british_pubs.csv` and export them as `scottish_pubs.json`.
* **Verification:** File `lab6/exports/scottish_pubs.json` generated successfully (4,091 records, ~2.0 MB).
* **Screenshot capture:** Studio 3T export wizard completion or File Explorer / Finder window displaying `scottish_pubs.json`.

