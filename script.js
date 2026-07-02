// ============================================================
// DATA: 168 Daily Tasks (6 months × 4 weeks × 7 days, 2-3 hrs each)
// Normalized: every week = exactly 7 days
// Added: Data Modeling, dbt, Airflow, Databricks, recurring SQL
// ============================================================
const roadmap = [
  {
    title: "Month 1 — SQL Mastery",
    weeks: [
      { title: "Week 1: Foundations", days: [
        { t: "SELECT, WHERE, ORDER BY — practice 5 basic queries", r: "https://leetcode.com/studyplan/top-sql-50/" },
        { t: "GROUP BY, HAVING, aggregate functions (COUNT, SUM, AVG, MAX, MIN)" },
        { t: "DISTINCT, LIMIT, OFFSET, aliases — solve 5 LeetCode Easy SQL", r: "https://leetcode.com/problemset/?topicSlugs=database&difficulty=EASY" },
        { t: "CASE WHEN, COALESCE, NULLIF — conditional logic in queries" },
        { t: "INNER JOIN and LEFT JOIN — Venn diagrams + 5 join problems", r: "https://datalemur.com/sql-tutorial/sql-join-types" },
        { t: "RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN, self joins" },
        { t: "Practice day: 10 mixed problems (Easy+Medium) — time yourself", r: "https://datalemur.com/questions?category=SQL&difficulty=Easy" }
      ]},
      { title: "Week 2: Intermediate SQL", days: [
        { t: "Subqueries in WHERE, FROM, SELECT — rewrite JOINs as subqueries" },
        { t: "Correlated subqueries + EXISTS vs IN — 5 medium problems", r: "https://leetcode.com/problems/department-highest-salary/" },
        { t: "UNION, UNION ALL, INTERSECT, EXCEPT — set operations" },
        { t: "String functions (CONCAT, SUBSTRING, REPLACE, TRIM, LIKE)" },
        { t: "Date functions (DATEADD, DATEDIFF, EXTRACT, FORMAT) + 5 problems" },
        { t: "PIVOT/UNPIVOT, dynamic aggregation techniques" },
        { t: "Practice day: solve 10 medium LeetCode SQL problems", r: "https://leetcode.com/problemset/?topicSlugs=database&difficulty=MEDIUM" }
      ]},
      { title: "Week 3: Window Functions", days: [
        { t: "ROW_NUMBER, RANK, DENSE_RANK — ranking problems", r: "https://datalemur.com/sql-tutorial/sql-window-functions" },
        { t: "LEAD, LAG — running differences, YoY comparisons" },
        { t: "SUM/AVG/COUNT OVER (PARTITION BY ... ORDER BY ...) — running totals" },
        { t: "NTILE, PERCENT_RANK, CUME_DIST — percentile calculations" },
        { t: "FIRST_VALUE, LAST_VALUE, NTH_VALUE + frame clause deep dive" },
        { t: "Complex window problems — top N per group, islands & gaps", r: "https://leetcode.com/problems/department-top-three-salaries/" },
        { t: "Practice day: 10 window function problems (StrataScratch)", r: "https://platform.stratascratch.com/coding?subcategory=window-functions" }
      ]},
      { title: "Week 4: CTEs, Optimization & Mock", days: [
        { t: "CTEs — rewrite complex queries, readability patterns", r: "https://datalemur.com/sql-tutorial/sql-cte" },
        { t: "Recursive CTEs — hierarchical data, generate series" },
        { t: "Indexes: B-tree, clustered vs non-clustered, covering indexes" },
        { t: "EXPLAIN/Execution plans — read and interpret query plans" },
        { t: "Query optimization: sargability, index usage, avoiding scans" },
        { t: "Temp tables vs CTEs vs subqueries — when to use which" },
        { t: "Month 1 mock: solve 5 hard SQL problems in 45 min", r: "https://datalemur.com/questions?category=SQL&difficulty=Hard" }
      ]}
    ]
  },
  {
    title: "Month 2 — Python & PySpark",
    weeks: [
      { title: "Week 1: Python Internals", days: [
        { t: "OOP: classes, __init__, inheritance, polymorphism — build 2 classes" },
        { t: "Dunder methods (__str__, __repr__, __len__) + decorators", r: "https://realpython.com/primer-on-python-decorators/" },
        { t: "Generators & iterators — yield, lazy evaluation, memory efficiency" },
        { t: "Context managers + exception handling best practices" },
        { t: "Collections module: defaultdict, Counter, deque, namedtuple" },
        { t: "File I/O: reading CSV, JSON, Parquet; list/dict comprehensions" },
        { t: "SQL practice (30 min): solve 2 medium window function problems", r: "https://leetcode.com/problemset/?topicSlugs=database&difficulty=MEDIUM" }
      ]},
      { title: "Week 2: Python for DE + Data Modeling Intro", days: [
        { t: "Lambda, map, filter, reduce — functional patterns for pipelines" },
        { t: "Regex (re module) — parsing logs, data cleaning patterns", r: "https://regexone.com/" },
        { t: "datetime, logging, argparse — production-ready scripts" },
        { t: "Data Modeling: star schema vs snowflake — concepts + when to use", r: "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/" },
        { t: "Data Modeling: fact tables, dimension tables, surrogate keys" },
        { t: "Data Modeling: design a star schema for an e-commerce scenario" },
        { t: "Mini project: build a CSV data validator with logging + SQL practice (2 problems)", r: "https://leetcode.com/problems/consecutive-numbers/" }
      ]},
      { title: "Week 3: PySpark Fundamentals", days: [
        { t: "Spark architecture: driver, executors, cluster manager, DAG", r: "https://spark.apache.org/docs/latest/cluster-overview.html" },
        { t: "PySpark setup, SparkSession, reading CSV/JSON/Parquet" },
        { t: "DataFrames: select, filter, withColumn, alias, drop, cast" },
        { t: "GroupBy, agg, pivot, unpivot operations in PySpark" },
        { t: "Joins in PySpark: broadcast, sort-merge, shuffle hash" },
        { t: "Window functions in PySpark — redo Month 1 SQL problems in Spark" },
        { t: "UDFs vs built-in functions — performance + SQL practice (2 problems)" }
      ]},
      { title: "Week 4: Spark Internals & Project", days: [
        { t: "Partitioning: repartition vs coalesce, partition pruning" },
        { t: "Caching: cache(), persist(), storage levels, when to use" },
        { t: "Spark UI: stages, tasks, shuffles, bottleneck identification", r: "https://spark.apache.org/docs/latest/web-ui.html" },
        { t: "Broadcast variables, accumulators, skew handling (salting)" },
        { t: "Mini project: ETL pipeline (CSV → clean → transform → Parquet)" },
        { t: "Unit testing PySpark with pytest + chispa library" },
        { t: "Month 2 mock: explain Spark internals + solve 3 PySpark problems" }
      ]}
    ]
  },
  {
    title: "Month 3 — Cloud, Fabric & dbt",
    weeks: [
      { title: "Week 1: Azure Data Platform", days: [
        { t: "Azure Storage: Blob, ADLS Gen2, containers, access tiers", r: "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-introduction" },
        { t: "Azure Data Factory: pipelines, activities, linked services" },
        { t: "ADF: copy activity, data flows, parameterization, triggers" },
        { t: "Azure SQL vs Synapse vs Cosmos DB — when to use which" },
        { t: "Security: Key Vault, Managed Identities, RBAC basics" },
        { t: "Hands-on: build ADF pipeline (copy CSV → transform → SQL)" },
        { t: "SQL practice: 2 hard problems + review Month 1 weak areas", r: "https://datalemur.com/questions?category=SQL&difficulty=Hard" }
      ]},
      { title: "Week 2: Microsoft Fabric & Delta Lake", days: [
        { t: "Fabric overview: workspaces, capacities, experiences, OneLake", r: "https://learn.microsoft.com/en-us/fabric/get-started/microsoft-fabric-overview" },
        { t: "Lakehouse: Delta tables, files section, SQL analytics endpoint" },
        { t: "Delta Lake deep dive: ACID, time travel, VACUUM, OPTIMIZE, Z-ORDER", r: "https://docs.delta.io/latest/index.html" },
        { t: "Medallion architecture: Bronze → Silver → Gold design patterns" },
        { t: "Notebooks in Fabric: PySpark + SQL cells, scheduling" },
        { t: "Hands-on: build 3-layer medallion lakehouse with sample data" },
        { t: "SQL practice: 2 medium problems (CTEs + window functions)" }
      ]},
      { title: "Week 3: dbt (data build tool)", days: [
        { t: "dbt overview: what it solves, ELT philosophy, project structure", r: "https://docs.getdbt.com/docs/introduction" },
        { t: "dbt models: SELECT-based transforms, ref(), source(), materializations" },
        { t: "dbt tests: unique, not_null, relationships, custom tests" },
        { t: "dbt incremental models: merge strategy, is_incremental()" },
        { t: "dbt documentation: descriptions, doc blocks, lineage graph" },
        { t: "Hands-on: build a dbt project with 5+ models (staging → marts)" },
        { t: "dbt best practices: naming, folder structure, style guide + SQL practice (2 problems)", r: "https://docs.getdbt.com/best-practices" }
      ]},
      { title: "Week 4: Fabric Advanced & DP-700 Prep", days: [
        { t: "Fabric pipelines: copy, Dataflow Gen2, notebook orchestration" },
        { t: "Fabric Warehouse: T-SQL, distributions, Git integration" },
        { t: "Real-Time Analytics: KQL Database, Eventstream basics" },
        { t: "CI/CD in Fabric: deployment pipelines, environment separation" },
        { t: "DP-700 practice questions (Microsoft Learn)", r: "https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/" },
        { t: "Security: RLS, workspace roles, sensitivity labels, monitoring" },
        { t: "Month 3 mock: explain medallion + Delta Lake + design a lakehouse" }
      ]}
    ]
  },
  {
    title: "Month 4 — System Design, Streaming & Airflow",
    weeks: [
      { title: "Week 1: Data Modeling & Batch Patterns", days: [
        { t: "Advanced data modeling: conformed dimensions, junk dimensions, degenerate dimensions" },
        { t: "SCD Type 1 (overwrite) and SCD Type 2 (history) — implement both" },
        { t: "SCD Type 3 + Type 6 (hybrid) — tradeoffs and use cases" },
        { t: "ETL vs ELT, idempotency, upsert/merge patterns" },
        { t: "Data quality: Great Expectations, schema validation, freshness checks", r: "https://docs.greatexpectations.io/docs/" },
        { t: "Metadata-driven pipelines: config tables, dynamic execution" },
        { t: "SQL practice: solve 3 hard problems (islands & gaps, consecutive)", r: "https://leetcode.com/problems/human-traffic-of-stadium/" }
      ]},
      { title: "Week 2: Streaming & Kafka", days: [
        { t: "Batch vs streaming vs micro-batch — tradeoffs and use cases" },
        { t: "Kafka fundamentals: topics, partitions, consumer groups, offsets", r: "https://kafka.apache.org/documentation/" },
        { t: "Kafka delivery: at-least-once, at-most-once, exactly-once semantics" },
        { t: "Azure Event Hubs: partitions, checkpointing, Kafka compatibility" },
        { t: "Spark Structured Streaming: readStream, writeStream, triggers" },
        { t: "Watermarking, windowing (tumbling, sliding, session), late data" },
        { t: "Hands-on: streaming pipeline (produce events → consume → aggregate)" }
      ]},
      { title: "Week 3: Apache Airflow & Orchestration", days: [
        { t: "Airflow architecture: scheduler, executor, webserver, metadata DB", r: "https://airflow.apache.org/docs/apache-airflow/stable/index.html" },
        { t: "DAGs, operators (Bash, Python, Sensor), task dependencies" },
        { t: "XComs, Variables, Connections, Hooks — data sharing patterns" },
        { t: "Scheduling: cron expressions, catchup, backfill, retries" },
        { t: "TaskFlow API, dynamic DAGs, branching, trigger rules" },
        { t: "Airflow vs ADF vs Prefect — comparison + when to use which" },
        { t: "Hands-on: build a multi-step DAG with error handling + SQL practice (2 problems)" }
      ]},
      { title: "Week 4: Architecture Design & CDC", days: [
        { t: "CDC (Change Data Capture): log-based vs query-based approaches", r: "https://debezium.io/documentation/reference/stable/tutorial.html" },
        { t: "Lambda vs Kappa architecture — draw both, explain tradeoffs" },
        { t: "Design exercise: e-commerce analytics platform (batch + real-time)" },
        { t: "Design exercise: real-time fraud detection system" },
        { t: "Design exercise: social media analytics pipeline" },
        { t: "File formats deep dive: Parquet vs ORC vs Avro vs Delta vs Iceberg" },
        { t: "Month 4 mock: system design interview — design a pipeline in 30 min" }
      ]}
    ]
  },
  {
    title: "Month 5 — Projects & Portfolio",
    weeks: [
      { title: "Week 1: Project 1 — End-to-End Batch Pipeline", days: [
        { t: "Project 1 planning: scope, data sources (REST API), target schema" },
        { t: "Set up repo, env, project structure, README skeleton, .gitignore" },
        { t: "Ingest: extract from REST API (ADO/Jira/public API) with Python" },
        { t: "Transform: clean, normalize, SCD Type 2, compute metrics" },
        { t: "Load: write to Delta Lake/SQL, implement idempotent loads" },
        { t: "Orchestrate: add scheduling + error handling + logging" },
        { t: "Document: README with architecture diagram, push to GitHub + SQL practice (2 problems)" }
      ]},
      { title: "Week 2: Project 2 — Medallion ETL with dbt", days: [
        { t: "Project 2 planning: Spotify/Weather/Stock API → insights" },
        { t: "Extract: API auth, pagination, rate limit handling, raw JSON" },
        { t: "Transform with dbt: staging models, intermediate, marts" },
        { t: "Implement data quality tests (dbt tests + Great Expectations)" },
        { t: "Add incremental loading, handle late-arriving data" },
        { t: "Build dashboard (Streamlit or Power BI) on gold/mart layer" },
        { t: "Polish: CI with GitHub Actions, README with screenshots + SQL practice (2 problems)" }
      ]},
      { title: "Week 3: Project 3 — Streaming Pipeline", days: [
        { t: "Project 3 planning: real-time source (IoT/Stock/Public stream)" },
        { t: "Set up event producer (Kafka/Event Hub), generate sample events" },
        { t: "Spark Structured Streaming: consume, transform, window aggregations" },
        { t: "Write to Delta Lake with checkpointing, handle failures" },
        { t: "Add monitoring: log latency, throughput, error rates" },
        { t: "Build real-time dashboard or alerting on processed data" },
        { t: "Document: architecture diagram, README, push to GitHub + SQL practice (2 problems)" }
      ]},
      { title: "Week 4: Portfolio & Online Presence", days: [
        { t: "GitHub profile README — compelling summary, pin best 3 repos", r: "https://github.com/abhisheknaiidu/awesome-github-profile-readme" },
        { t: "Architecture diagrams for all projects (Mermaid or draw.io)" },
        { t: "Write a technical blog post on Medium/Hashnode about one project" },
        { t: "Record 5-min video walkthrough of your best project" },
        { t: "LinkedIn: headline, about section, featured projects, skills" },
        { t: "Clean all code: remove secrets, add .env.example, LICENSE files" },
        { t: "Get peer feedback, iterate on profile + SQL practice (3 problems)" }
      ]}
    ]
  },
  {
    title: "Month 6 — Interview Prep & Applications",
    weeks: [
      { title: "Week 1: Technical Revision Blitz", days: [
        { t: "SQL rapid fire: 10 medium/hard problems in 60 minutes" },
        { t: "Python coding: 5 string/array problems (hashmaps, two pointers)", r: "https://leetcode.com/studyplan/top-interview-150/" },
        { t: "PySpark scenarios: 5 transformation Qs (groupBy, window, join)" },
        { t: "System design: re-draw all 3 architectures from memory" },
        { t: "Data modeling: design star schema for 2 new scenarios from scratch" },
        { t: "Azure/Fabric/dbt quiz: answer 30 rapid-fire concept questions" },
        { t: "Airflow + Kafka + CDC: explain each in 5 minutes (record yourself)" }
      ]},
      { title: "Week 2: Behavioral & Resume", days: [
        { t: "Write STAR stories: 5 scenarios (conflict, failure, leadership, initiative)", r: "https://www.themuse.com/advice/star-interview-method" },
        { t: "Practice: 'Tell me about yourself' — 90 sec pitch, 3 versions" },
        { t: "Practice: 'Why DE?' + 'Explain project to non-tech person'" },
        { t: "Resume: tailor for DE roles, quantify impact, 1-page format" },
        { t: "Resume review: get feedback from 2 people, iterate" },
        { t: "Research target companies: tech stack, culture, Glassdoor reviews" },
        { t: "Prepare 5 questions to ask interviewers + mock behavioral" }
      ]},
      { title: "Week 3: Mock Interviews", days: [
        { t: "Full mock #1: SQL (30 min) + Python (20 min) + System Design (40 min)" },
        { t: "Review mock #1: note weak areas, focused practice on gaps" },
        { t: "Full mock #2: Technical (60 min) + Behavioral (30 min)" },
        { t: "Review mock #2: iterate on clarity, confidence, timing" },
        { t: "Practice company-specific formats: case study, live coding, take-home" },
        { t: "DSA basics for Amazon/Microsoft: arrays, hashmaps, sorting — 5 problems", r: "https://leetcode.com/studyplan/top-interview-150/" },
        { t: "Final mock #3: complete interview loop simulation (2.5 hours)" }
      ]},
      { title: "Week 4: Apply & Iterate", days: [
        { t: "Apply to 10: Accenture, Deloitte, Tiger Analytics, LTIMindtree, Brillio" },
        { t: "Apply to 10: Fractal, ZS, Mu Sigma + stretch (Microsoft, Amazon)" },
        { t: "Networking: message 5 people at target companies on LinkedIn" },
        { t: "Follow up on applications + continue applying to new openings" },
        { t: "Rapid-fire revision: 15 min SQL + 15 min Python + 15 min design" },
        { t: "Continue interviewing — treat each round as practice for the next" },
        { t: "Reflect on 6-month journey, update plan for continued growth" }
      ]}
    ]
  }
];

// ============================================================
// DATA: SQL Practice Questions (100 curated — 10 topics × 10 each)
// ============================================================
const sqlQuestions = [
  { topic: "1. Basics & Filtering", questions: [
    { title: "Recyclable and Low Fat Products", url: "https://leetcode.com/problems/recyclable-and-low-fat-products/", difficulty: "easy" },
    { title: "Find Customer Referee", url: "https://leetcode.com/problems/find-customer-referee/", difficulty: "easy" },
    { title: "Big Countries", url: "https://leetcode.com/problems/big-countries/", difficulty: "easy" },
    { title: "Article Views I", url: "https://leetcode.com/problems/article-views-i/", difficulty: "easy" },
    { title: "Invalid Tweets", url: "https://leetcode.com/problems/invalid-tweets/", difficulty: "easy" },
    { title: "Replace Employee ID With Unique Identifier", url: "https://leetcode.com/problems/replace-employee-id-with-the-unique-identifier/", difficulty: "easy" },
    { title: "Customers Who Never Order", url: "https://leetcode.com/problems/customers-who-never-order/", difficulty: "easy" },
    { title: "Average Selling Price", url: "https://leetcode.com/problems/average-selling-price/", difficulty: "easy" },
    { title: "Monthly Transactions I", url: "https://leetcode.com/problems/monthly-transactions-i/", difficulty: "medium" },
    { title: "Not Boring Movies", url: "https://leetcode.com/problems/not-boring-movies/", difficulty: "easy" },
  ]},
  { topic: "2. GROUP BY & Aggregations", questions: [
    { title: "Duplicate Emails", url: "https://leetcode.com/problems/duplicate-emails/", difficulty: "easy" },
    { title: "Classes More Than 5 Students", url: "https://leetcode.com/problems/classes-more-than-5-students/", difficulty: "easy" },
    { title: "Customer Placing Largest Number of Orders", url: "https://leetcode.com/problems/customer-placing-the-largest-number-of-orders/", difficulty: "easy" },
    { title: "Immediate Food Delivery I", url: "https://leetcode.com/problems/immediate-food-delivery-i/", difficulty: "easy" },
    { title: "Queries Quality and Percentage", url: "https://leetcode.com/problems/queries-quality-and-percentage/", difficulty: "easy" },
    { title: "Count Salary Categories", url: "https://leetcode.com/problems/count-salary-categories/", difficulty: "medium" },
    { title: "Percentage of Users Attended a Contest", url: "https://leetcode.com/problems/percentage-of-users-attended-a-contest/", difficulty: "easy" },
    { title: "Product Price at a Given Date", url: "https://leetcode.com/problems/product-price-at-a-given-date/", difficulty: "medium" },
    { title: "Histogram of Users (DataLemur)", url: "https://datalemur.com/questions/sql-histogram-tweets", difficulty: "easy" },
    { title: "Compressed Mean (DataLemur)", url: "https://datalemur.com/questions/alibaba-compressed-mean", difficulty: "easy" },
  ]},
  { topic: "3. JOINs & Relationships", questions: [
    { title: "Employee Bonus", url: "https://leetcode.com/problems/employee-bonus/", difficulty: "easy" },
    { title: "Students and Examinations", url: "https://leetcode.com/problems/students-and-examinations/", difficulty: "easy" },
    { title: "Managers with at Least 5 Reports", url: "https://leetcode.com/problems/managers-with-at-least-5-direct-reports/", difficulty: "medium" },
    { title: "Confirmation Rate", url: "https://leetcode.com/problems/confirmation-rate/", difficulty: "medium" },
    { title: "Product Sales Analysis I", url: "https://leetcode.com/problems/product-sales-analysis-i/", difficulty: "easy" },
    { title: "Last Person to Fit in the Bus", url: "https://leetcode.com/problems/last-person-to-fit-in-the-bus/", difficulty: "medium" },
    { title: "Restaurant Growth", url: "https://leetcode.com/problems/restaurant-growth/", difficulty: "medium" },
    { title: "Trips and Users", url: "https://leetcode.com/problems/trips-and-users/", difficulty: "hard" },
    { title: "Rising Temperature", url: "https://leetcode.com/problems/rising-temperature/", difficulty: "easy" },
    { title: "Self Join Practice (StrataScratch)", url: "https://platform.stratascratch.com/coding?difficulties=2&subcategory=join", difficulty: "medium" },
  ]},
  { topic: "4. Window Functions — Ranking", questions: [
    { title: "Rank Scores", url: "https://leetcode.com/problems/rank-scores/", difficulty: "medium" },
    { title: "Department Highest Salary", url: "https://leetcode.com/problems/department-highest-salary/", difficulty: "medium" },
    { title: "Department Top Three Salaries", url: "https://leetcode.com/problems/department-top-three-salaries/", difficulty: "hard" },
    { title: "Nth Highest Salary", url: "https://leetcode.com/problems/nth-highest-salary/", difficulty: "medium" },
    { title: "Consecutive Numbers", url: "https://leetcode.com/problems/consecutive-numbers/", difficulty: "medium" },
    { title: "Row Number Problem (DataLemur)", url: "https://datalemur.com/questions/sql-rolling-average", difficulty: "medium" },
    { title: "Top 5 Artists (DataLemur)", url: "https://datalemur.com/questions/top-fans-rank", difficulty: "medium" },
    { title: "Median Employee Salary", url: "https://leetcode.com/problems/median-employee-salary/", difficulty: "hard" },
    { title: "Odd Even Measurements (DataLemur)", url: "https://datalemur.com/questions/odd-even-measurements", difficulty: "medium" },
    { title: "Ranking (StrataScratch)", url: "https://platform.stratascratch.com/coding?difficulties=2&subcategory=ranking", difficulty: "medium" },
  ]},
  { topic: "5. Window Functions — Running & Cumulative", questions: [
    { title: "Running Total of Posts (DataLemur)", url: "https://datalemur.com/questions/sql-running-total", difficulty: "medium" },
    { title: "YoY Growth (DataLemur)", url: "https://datalemur.com/questions/yoy-growth-rate", difficulty: "hard" },
    { title: "Rolling Average (DataLemur)", url: "https://datalemur.com/questions/sql-rolling-average", difficulty: "medium" },
    { title: "Game Play Analysis V", url: "https://leetcode.com/problems/game-play-analysis-v/", difficulty: "hard" },
    { title: "Average Time of Process per Machine", url: "https://leetcode.com/problems/average-time-of-process-per-machine/", difficulty: "easy" },
    { title: "Cumulative Sum & Running Totals", url: "https://platform.stratascratch.com/coding?difficulties=3&subcategory=window-functions", difficulty: "hard" },
    { title: "Moving Average From Data Stream", url: "https://leetcode.com/problems/moving-average-from-data-stream/", difficulty: "easy" },
    { title: "Signup Activation Rate (DataLemur)", url: "https://datalemur.com/questions/signup-confirmation-rate", difficulty: "medium" },
    { title: "Server Utilization (DataLemur)", url: "https://datalemur.com/questions/total-utilization-time", difficulty: "medium" },
    { title: "Window Functions Hard (StrataScratch)", url: "https://platform.stratascratch.com/coding?difficulties=3&subcategory=window-functions", difficulty: "hard" },
  ]},
  { topic: "6. CTEs & Recursive Queries", questions: [
    { title: "Exchange Seats", url: "https://leetcode.com/problems/exchange-seats/", difficulty: "medium" },
    { title: "Tree Node", url: "https://leetcode.com/problems/tree-node/", difficulty: "medium" },
    { title: "Second Highest Salary", url: "https://leetcode.com/problems/second-highest-salary/", difficulty: "medium" },
    { title: "Human Traffic of Stadium", url: "https://leetcode.com/problems/human-traffic-of-stadium/", difficulty: "hard" },
    { title: "Friend Requests II", url: "https://leetcode.com/problems/friend-requests-ii-who-has-the-most-friends/", difficulty: "medium" },
    { title: "Recursive CTE: Employee Hierarchy", url: "https://leetcode.com/problems/all-people-report-to-the-given-manager/", difficulty: "medium" },
    { title: "Active Users (DataLemur)", url: "https://datalemur.com/questions/user-retention", difficulty: "hard" },
    { title: "Supercloud Customer (DataLemur)", url: "https://datalemur.com/questions/supercloud-customer", difficulty: "medium" },
    { title: "CTE Practice (StrataScratch)", url: "https://platform.stratascratch.com/coding?difficulties=3&subcategory=cte", difficulty: "hard" },
    { title: "Flights With Most Passengers", url: "https://leetcode.com/problems/the-number-of-passengers-in-each-bus-i/", difficulty: "medium" },
  ]},
  { topic: "7. Subqueries & Correlated", questions: [
    { title: "Employees Earning More Than Managers", url: "https://leetcode.com/problems/employees-earning-more-than-their-managers/", difficulty: "easy" },
    { title: "Customers Who Bought All Products", url: "https://leetcode.com/problems/customers-who-bought-all-products/", difficulty: "medium" },
    { title: "Investments in 2016", url: "https://leetcode.com/problems/investments-in-2016/", difficulty: "medium" },
    { title: "Department Highest Salary", url: "https://leetcode.com/problems/department-highest-salary/", difficulty: "medium" },
    { title: "Active Businesses", url: "https://leetcode.com/problems/active-businesses/", difficulty: "medium" },
    { title: "Apples & Oranges", url: "https://leetcode.com/problems/apples-oranges/", difficulty: "medium" },
    { title: "User Purchase Platform", url: "https://leetcode.com/problems/user-purchase-platform/", difficulty: "hard" },
    { title: "Winning Candidate", url: "https://leetcode.com/problems/winning-candidate/", difficulty: "medium" },
    { title: "Shortest Distance in a Plane", url: "https://leetcode.com/problems/shortest-distance-in-a-plane/", difficulty: "medium" },
    { title: "Subquery Practice (DataLemur)", url: "https://datalemur.com/questions?category=SQL&difficulty=Hard", difficulty: "hard" },
  ]},
  { topic: "8. CASE, PIVOT & Conditional Logic", questions: [
    { title: "Capital Gain/Loss", url: "https://leetcode.com/problems/capital-gainloss/", difficulty: "medium" },
    { title: "Reformat Department Table", url: "https://leetcode.com/problems/reformat-department-table/", difficulty: "easy" },
    { title: "Triangle Judgement", url: "https://leetcode.com/problems/triangle-judgement/", difficulty: "easy" },
    { title: "Swap Salary", url: "https://leetcode.com/problems/swap-salary/", difficulty: "easy" },
    { title: "Calculate Special Bonus", url: "https://leetcode.com/problems/calculate-special-bonus/", difficulty: "easy" },
    { title: "Patients With a Condition", url: "https://leetcode.com/problems/patients-with-a-condition/", difficulty: "easy" },
    { title: "Fix Names in a Table", url: "https://leetcode.com/problems/fix-names-in-a-table/", difficulty: "easy" },
    { title: "Group Sold Products by Date", url: "https://leetcode.com/problems/group-sold-products-by-the-date/", difficulty: "easy" },
    { title: "Market Analysis I", url: "https://leetcode.com/problems/market-analysis-i/", difficulty: "medium" },
    { title: "Pivoting Data (DataLemur)", url: "https://datalemur.com/questions/international-call-percentage", difficulty: "medium" },
  ]},
  { topic: "9. Date/String Functions & Advanced", questions: [
    { title: "Game Play Analysis IV", url: "https://leetcode.com/problems/game-play-analysis-iv/", difficulty: "medium" },
    { title: "Market Analysis II", url: "https://leetcode.com/problems/market-analysis-ii/", difficulty: "hard" },
    { title: "Report Contiguous Dates", url: "https://leetcode.com/problems/report-contiguous-dates/", difficulty: "hard" },
    { title: "Find Users With Valid Emails", url: "https://leetcode.com/problems/find-users-with-valid-e-mails/", difficulty: "easy" },
    { title: "Patients With a Condition", url: "https://leetcode.com/problems/patients-with-a-condition/", difficulty: "easy" },
    { title: "Second Person to Enter", url: "https://leetcode.com/problems/the-number-of-rich-customers/", difficulty: "easy" },
    { title: "Delete Duplicate Emails", url: "https://leetcode.com/problems/delete-duplicate-emails/", difficulty: "easy" },
    { title: "Immediate Food Delivery II", url: "https://leetcode.com/problems/immediate-food-delivery-ii/", difficulty: "medium" },
    { title: "Page Recommendations (DataLemur)", url: "https://datalemur.com/questions/sql-page-with-no-likes", difficulty: "easy" },
    { title: "Dates & Strings (StrataScratch)", url: "https://platform.stratascratch.com/coding?difficulties=2&subcategory=datetime", difficulty: "medium" },
  ]},
  { topic: "10. Interview Favorites & Company Specials", questions: [
    { title: "Spotify Listening (StrataScratch)", url: "https://platform.stratascratch.com/coding?company=Spotify&difficulties=3", difficulty: "hard" },
    { title: "Amazon DE Questions (StrataScratch)", url: "https://platform.stratascratch.com/coding?company=Amazon&difficulties=3", difficulty: "hard" },
    { title: "Deloitte Questions (StrataScratch)", url: "https://platform.stratascratch.com/coding?company=Deloitte", difficulty: "medium" },
    { title: "Microsoft Questions (StrataScratch)", url: "https://platform.stratascratch.com/coding?company=Microsoft&difficulties=3", difficulty: "hard" },
    { title: "Card Launch Success (DataLemur)", url: "https://datalemur.com/questions/card-launch-success", difficulty: "medium" },
    { title: "Pharmacy Analytics III (DataLemur)", url: "https://datalemur.com/questions/total-drugs-sales", difficulty: "easy" },
    { title: "Sending vs Opening Snaps (DataLemur)", url: "https://datalemur.com/questions/time-spent-snaps", difficulty: "medium" },
    { title: "Teams Power Users (DataLemur)", url: "https://datalemur.com/questions/teams-power-users", difficulty: "easy" },
    { title: "Repeated Purchases (DataLemur)", url: "https://datalemur.com/questions/repeated-purchases", difficulty: "hard" },
    { title: "Top Interview SQL 50 (LeetCode)", url: "https://leetcode.com/studyplan/top-sql-50/", difficulty: "medium" },
  ]}
];

// ============================================================
// DATA: YouTube Video Resources per Month
// ============================================================
const youtubeResources = [
  {
    month: "Month 1 — SQL Mastery",
    sections: [
      { topic: "SQL Fundamentals (Full Courses)", videos: [
        { title: "SQL Tutorial - Full Database Course for Beginners — freeCodeCamp", url: "https://www.youtube.com/results?search_query=freeCodeCamp+SQL+full+database+course+beginners", duration: "4h" },
        { title: "SQL Tutorial for Beginners — Programming with Mosh", url: "https://www.youtube.com/results?search_query=programming+with+mosh+SQL+tutorial+beginners", duration: "3h" },
        { title: "SQL for Data Analytics — Alex The Analyst", url: "https://www.youtube.com/results?search_query=alex+the+analyst+SQL+for+data+analytics+full+course", duration: "4h" },
      ]},
      { topic: "Window Functions", videos: [
        { title: "SQL Window Functions — TechTFQ (Playlist)", url: "https://www.youtube.com/results?search_query=techTFQ+SQL+window+functions+tutorial", duration: "1.5h" },
        { title: "Window Functions in SQL — LearnSQL", url: "https://www.youtube.com/results?search_query=SQL+window+functions+ROW_NUMBER+RANK+tutorial", duration: "45m" },
        { title: "Advanced SQL: Window Functions — DataCamp", url: "https://www.youtube.com/results?search_query=advanced+SQL+window+functions+partition+by+tutorial", duration: "30m" },
      ]},
      { topic: "SQL Interview Prep", videos: [
        { title: "Top SQL Interview Questions — TechTFQ", url: "https://www.youtube.com/results?search_query=techTFQ+top+SQL+interview+questions", duration: "30m" },
        { title: "Solve SQL Puzzles — DataLemur YouTube", url: "https://www.youtube.com/results?search_query=datalemur+SQL+interview+questions+walkthrough", duration: "45m" },
        { title: "SQL Query Optimization Tips — Hussein Nasser", url: "https://www.youtube.com/results?search_query=hussein+nasser+SQL+query+optimization", duration: "35m" },
      ]},
      { topic: "CTEs & Indexes", videos: [
        { title: "CTEs in SQL Explained — Alex The Analyst", url: "https://www.youtube.com/results?search_query=alex+the+analyst+CTEs+SQL+tutorial", duration: "15m" },
        { title: "SQL Indexes Explained — Web Dev Simplified", url: "https://www.youtube.com/results?search_query=web+dev+simplified+SQL+indexes+explained", duration: "15m" },
        { title: "SQL Execution Plans & Performance — Brent Ozar", url: "https://www.youtube.com/results?search_query=brent+ozar+SQL+execution+plans+beginners", duration: "1h" },
      ]}
    ]
  },
  {
    month: "Month 2 — Python & PySpark",
    sections: [
      { topic: "Python for Data Engineering", videos: [
        { title: "Python Full Course for Beginners — freeCodeCamp", url: "https://www.youtube.com/results?search_query=freeCodeCamp+python+full+course+beginners+2024", duration: "4.5h" },
        { title: "Python OOP Tutorial — Corey Schafer (Playlist)", url: "https://www.youtube.com/results?search_query=corey+schafer+python+OOP+tutorial+playlist", duration: "2h" },
        { title: "Python Decorators & Generators — Corey Schafer", url: "https://www.youtube.com/results?search_query=corey+schafer+python+decorators+generators", duration: "30m" },
      ]},
      { topic: "PySpark", videos: [
        { title: "PySpark Full Course — Krish Naik", url: "https://www.youtube.com/results?search_query=krish+naik+pyspark+full+course+tutorial", duration: "6h" },
        { title: "Apache Spark Core Concepts — Databricks", url: "https://www.youtube.com/results?search_query=apache+spark+core+concepts+databricks+tutorial", duration: "30m" },
        { title: "PySpark for Beginners — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+pyspark+beginners+tutorial", duration: "2h" },
        { title: "Spark Performance Tuning — Rock the JVM", url: "https://www.youtube.com/results?search_query=rock+the+JVM+spark+performance+tuning", duration: "1h" },
      ]},
      { topic: "Data Modeling Basics", videos: [
        { title: "Dimensional Modeling — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+dimensional+modeling+star+schema", duration: "15m" },
        { title: "Star Schema vs Snowflake Explained", url: "https://www.youtube.com/results?search_query=star+schema+vs+snowflake+schema+data+warehouse+explained", duration: "20m" },
        { title: "Fact vs Dimension Tables — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+fact+table+dimension+table+data+modeling", duration: "20m" },
      ]}
    ]
  },
  {
    month: "Month 3 — Cloud, Fabric & dbt",
    sections: [
      { topic: "Azure Data Factory", videos: [
        { title: "Azure Data Factory Full Course — Adam Marczak", url: "https://www.youtube.com/results?search_query=adam+marczak+azure+data+factory+full+course", duration: "3h" },
        { title: "ADF Tutorial for Beginners — WafaStudies", url: "https://www.youtube.com/results?search_query=wafastudies+azure+data+factory+tutorial+beginners", duration: "4h" },
        { title: "ADF End-to-End Project — Mr. K Talks Tech", url: "https://www.youtube.com/results?search_query=mr+k+talks+tech+azure+data+factory+project", duration: "1h" },
      ]},
      { topic: "Microsoft Fabric", videos: [
        { title: "Microsoft Fabric Full Course — WafaStudies", url: "https://www.youtube.com/results?search_query=wafastudies+microsoft+fabric+full+course", duration: "5h" },
        { title: "Fabric Lakehouse Tutorial — Guy in a Cube", url: "https://www.youtube.com/results?search_query=guy+in+a+cube+microsoft+fabric+lakehouse+tutorial", duration: "30m" },
        { title: "Medallion Architecture in Fabric — Mr. K Talks Tech", url: "https://www.youtube.com/results?search_query=mr+k+talks+tech+medallion+architecture+fabric", duration: "25m" },
        { title: "DP-700 Exam Prep — Full Study Guide", url: "https://www.youtube.com/results?search_query=DP-700+exam+prep+microsoft+fabric+analytics+engineer", duration: "3h" },
      ]},
      { topic: "Delta Lake", videos: [
        { title: "Delta Lake Explained — Advancing Analytics", url: "https://www.youtube.com/results?search_query=advancing+analytics+delta+lake+explained", duration: "15m" },
        { title: "Delta Lake Tutorial — Databricks", url: "https://www.youtube.com/results?search_query=databricks+delta+lake+tutorial+ACID+time+travel", duration: "45m" },
        { title: "Delta Lake vs Parquet — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+delta+lake+vs+parquet", duration: "15m" },
      ]},
      { topic: "dbt (data build tool)", videos: [
        { title: "dbt Core Full Course — freeCodeCamp", url: "https://www.youtube.com/results?search_query=freeCodeCamp+dbt+core+full+course", duration: "3.5h" },
        { title: "dbt Fundamentals (Official Free Course)", url: "https://courses.getdbt.com/courses/fundamentals", duration: "5h" },
        { title: "dbt Tutorial for Beginners — Kahan Data Solutions", url: "https://www.youtube.com/results?search_query=kahan+data+solutions+dbt+tutorial+beginners", duration: "30m" },
        { title: "dbt Best Practices — dbt Labs", url: "https://www.youtube.com/results?search_query=dbt+labs+best+practices+data+modeling", duration: "40m" },
      ]}
    ]
  },
  {
    month: "Month 4 — System Design, Streaming & Airflow",
    sections: [
      { topic: "Apache Airflow", videos: [
        { title: "Airflow Full Course — Astronomer (Official Playlist)", url: "https://www.youtube.com/results?search_query=astronomer+apache+airflow+tutorial+full+course", duration: "4h" },
        { title: "Airflow Tutorial for Beginners — Marc Lamberti", url: "https://www.youtube.com/results?search_query=marc+lamberti+apache+airflow+tutorial+beginners", duration: "2h" },
        { title: "Apache Airflow in Practice — TupleSpectra", url: "https://www.youtube.com/results?search_query=tuplespectra+apache+airflow+tutorial", duration: "1.5h" },
        { title: "Airflow DAGs, Operators, XComs Explained", url: "https://www.youtube.com/results?search_query=apache+airflow+DAG+operators+XCom+tutorial+explained", duration: "45m" },
        { title: "Airflow vs Prefect vs Dagster — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+airflow+vs+prefect+vs+dagster", duration: "20m" },
      ]},
      { topic: "Apache Kafka & Streaming", videos: [
        { title: "Kafka Full Course — Conduktor", url: "https://www.youtube.com/results?search_query=conduktor+apache+kafka+full+course+beginners", duration: "3h" },
        { title: "Kafka in 100 Seconds — Fireship", url: "https://www.youtube.com/results?search_query=fireship+kafka+100+seconds", duration: "3m" },
        { title: "Kafka for Beginners — Stephane Maarek", url: "https://www.youtube.com/results?search_query=stephane+maarek+apache+kafka+beginners+course", duration: "30m" },
        { title: "Spark Structured Streaming Tutorial", url: "https://www.youtube.com/results?search_query=spark+structured+streaming+tutorial+beginners+pyspark", duration: "1h" },
      ]},
      { topic: "System Design for Data Engineering", videos: [
        { title: "Data Pipeline System Design — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+data+pipeline+system+design", duration: "30m" },
        { title: "Design a Data Pipeline — Interview", url: "https://www.youtube.com/results?search_query=system+design+interview+data+pipeline+architecture", duration: "25m" },
        { title: "Lambda vs Kappa Architecture — Explained", url: "https://www.youtube.com/results?search_query=lambda+vs+kappa+architecture+data+engineering+explained", duration: "15m" },
        { title: "Change Data Capture (CDC) Explained", url: "https://www.youtube.com/results?search_query=change+data+capture+CDC+explained+debezium+tutorial", duration: "20m" },
      ]},
      { topic: "Data Modeling (Advanced)", videos: [
        { title: "SCD Type 1, 2, 3 Explained — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+slowly+changing+dimensions+SCD+type+1+2", duration: "25m" },
        { title: "Advanced Dimensional Modeling — Kimball", url: "https://www.youtube.com/results?search_query=kimball+dimensional+modeling+advanced+data+warehouse", duration: "45m" },
        { title: "Great Expectations Data Quality Tutorial", url: "https://www.youtube.com/results?search_query=great+expectations+data+quality+python+tutorial", duration: "30m" },
      ]}
    ]
  },
  {
    month: "Month 5 — Projects & Portfolio",
    sections: [
      { topic: "End-to-End DE Projects (Inspiration)", videos: [
        { title: "End-to-End DE Project: Spotify ETL — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+end+to+end+data+engineering+project+spotify", duration: "45m" },
        { title: "Real-time Streaming Project — CodeWithYu", url: "https://www.youtube.com/results?search_query=code+with+yu+data+engineering+streaming+project", duration: "1.5h" },
        { title: "Stock Market Kafka Project — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+stock+market+kafka+data+engineering+project", duration: "1h" },
        { title: "ETL Pipeline with Airflow Project", url: "https://www.youtube.com/results?search_query=data+engineering+project+ETL+pipeline+airflow+tutorial", duration: "2h" },
        { title: "5 DE Projects for Your Portfolio — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+data+engineering+projects+portfolio", duration: "20m" },
      ]},
      { topic: "GitHub & Portfolio Tips", videos: [
        { title: "How to Make a GitHub Profile README", url: "https://www.youtube.com/results?search_query=how+to+make+github+profile+README+tutorial", duration: "15m" },
        { title: "Build a Data Engineering Portfolio — Andreas Kretz", url: "https://www.youtube.com/results?search_query=andreas+kretz+data+engineering+portfolio+tips", duration: "30m" },
        { title: "How to Write Technical Blog Posts", url: "https://www.youtube.com/results?search_query=how+to+write+technical+blog+posts+developer", duration: "12m" },
      ]},
      { topic: "CI/CD & Docker", videos: [
        { title: "GitHub Actions Tutorial — TechWorld with Nana", url: "https://www.youtube.com/results?search_query=techworld+with+nana+github+actions+tutorial", duration: "30m" },
        { title: "Docker Full Course — TechWorld with Nana", url: "https://www.youtube.com/results?search_query=techworld+with+nana+docker+tutorial+full+course", duration: "2h" },
        { title: "Docker for Data Engineers — Seattle Data Guy", url: "https://www.youtube.com/results?search_query=seattle+data+guy+docker+data+engineering", duration: "20m" },
      ]}
    ]
  },
  {
    month: "Month 6 — Interview Prep & Applications",
    sections: [
      { topic: "DE Interview Prep", videos: [
        { title: "Data Engineering Interview Questions — TechTFQ", url: "https://www.youtube.com/results?search_query=techTFQ+data+engineering+interview+questions", duration: "45m" },
        { title: "Top DE Interview Questions — Darshil Parmar", url: "https://www.youtube.com/results?search_query=darshil+parmar+data+engineering+interview+questions", duration: "1h" },
        { title: "SQL Interview Questions for DE — TechTFQ", url: "https://www.youtube.com/results?search_query=techTFQ+SQL+interview+questions+data+engineer", duration: "30m" },
        { title: "PySpark Interview Questions Explained", url: "https://www.youtube.com/results?search_query=pyspark+interview+questions+answers+data+engineer", duration: "40m" },
      ]},
      { topic: "Behavioral & Communication", videos: [
        { title: "STAR Method Interview Answers — Examples", url: "https://www.youtube.com/results?search_query=STAR+method+interview+answers+examples+behavioral", duration: "20m" },
        { title: "Tell Me About Yourself — Best Answer — Jeff Su", url: "https://www.youtube.com/results?search_query=jeff+su+tell+me+about+yourself+best+answer", duration: "10m" },
        { title: "Salary Negotiation Tips for Engineers", url: "https://www.youtube.com/results?search_query=salary+negotiation+tips+software+engineer", duration: "15m" },
      ]},
      { topic: "Mock Interviews & System Design", videos: [
        { title: "Mock Data Engineering Interview", url: "https://www.youtube.com/results?search_query=mock+data+engineering+interview+SQL+python+system+design", duration: "45m" },
        { title: "System Design Interview for DE", url: "https://www.youtube.com/results?search_query=system+design+interview+data+engineering+pipeline", duration: "30m" },
        { title: "How to Get into Product Companies — Tips", url: "https://www.youtube.com/results?search_query=how+to+get+into+product+based+company+data+engineer+tips", duration: "15m" },
      ]}
    ]
  }
];

// ============================================================
// TIPS: Rotating daily tips by current month
// ============================================================
const tips = [
  ["Always test with edge cases: NULLs, empty sets, duplicates.", "Window functions are the #1 SQL interview topic — practice daily.", "If a query is slow, check the execution plan FIRST.", "Interviewers love 'walk me through your approach' — practice explaining aloud."],
  ["In Python interviews, generators show you understand memory efficiency.", "PySpark: always prefer built-in functions over UDFs for performance.", "When explaining Spark, start with the DAG — it shows you understand lazy evaluation.", "Unit testing your transforms is what separates junior from senior."],
  ["Delta Lake's time travel is an instant interview talking point.", "Medallion architecture: always explain WHY each layer exists, not just WHAT.", "dbt's lineage graph is your best friend for explaining project impact.", "Fabric tip: always mention OneLake as the unified storage layer."],
  ["SCD Type 2 is asked in 80% of DE interviews — know the MERGE pattern cold.", "Kafka: explain partitions as parallelism, consumer groups as scaling.", "Airflow DAGs: think of them as code-defined dependency graphs.", "System design tip: always start with requirements before drawing boxes."],
  ["Your GitHub README is your resume's best supporting evidence.", "Architecture diagrams > walls of text. Always include one in projects.", "In projects, show error handling — it proves production-readiness.", "Blog posts make you stand out — even 1 good post helps."],
  ["In mock interviews, silence is OK — take 30 seconds to think.", "'Tell me about yourself' should be: past → present → future in 90 sec.", "Research the company's tech stack before the interview — mention it.", "After rejection, ask for feedback — it's free coaching."]
];

// ============================================================
// APP STATE & UTILITIES
// ============================================================
function getStartDate() {
  return localStorage.getItem("startDate") || new Date().toISOString().split("T")[0];
}
function setStartDate(d) { localStorage.setItem("startDate", d); }
function todayStr() { return new Date().toISOString().split("T")[0]; }

function getDayNumber(dateStr) {
  const start = new Date(getStartDate());
  const current = new Date(dateStr || todayStr());
  return Math.floor((current - start) / 86400000) + 1;
}

function getLog(dateStr) {
  const d = localStorage.getItem("log_" + dateStr);
  return d ? JSON.parse(d) : null;
}

function saveLog(dateStr, hours, notes, confidence) {
  localStorage.setItem("log_" + dateStr, JSON.stringify({
    hours: parseFloat(hours) || 0,
    notes: notes || "",
    confidence: parseInt(confidence) || 0,
    date: dateStr
  }));
}

function getAllLogs() {
  const logs = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("log_")) logs[key.slice(4)] = JSON.parse(localStorage.getItem(key));
  }
  return logs;
}

function getTaskKey(mi, wi, di) { return `task_${mi}_${wi}_${di}`; }
function isTaskDone(mi, wi, di) { return localStorage.getItem(getTaskKey(mi, wi, di)) === "1"; }
function setTaskDone(mi, wi, di, done) { localStorage.setItem(getTaskKey(mi, wi, di), done ? "1" : "0"); }

function getConfidence(mi, wi, di) { return parseInt(localStorage.getItem(`conf_${mi}_${wi}_${di}`)) || 0; }
function setConfidence(mi, wi, di, val) { localStorage.setItem(`conf_${mi}_${wi}_${di}`, val.toString()); }

function getSQLKey(ti, qi) { return `sql_${ti}_${qi}`; }
function isSQLDone(ti, qi) { return localStorage.getItem(getSQLKey(ti, qi)) === "1"; }

// Rest days
function isRestDay(dateStr) { return localStorage.getItem("rest_" + dateStr) === "1"; }
function setRestDay(dateStr) { localStorage.setItem("rest_" + dateStr, "1"); }
function getRestDaysThisWeek(dateStr) {
  const d = new Date(dateStr);
  const dow = d.getDay();
  let count = 0;
  for (let i = -dow; i < 7 - dow; i++) {
    const check = new Date(d.getTime() + i * 86400000).toISOString().split("T")[0];
    if (isRestDay(check)) count++;
  }
  return count;
}

// Task text helper (handles both string and object format)
function taskText(day) { return typeof day === "string" ? day : day.t; }
function taskLink(day) { return (typeof day === "object" && day.r) ? day.r : null; }

// Counting
function countTasks() {
  let total = 0, done = 0;
  roadmap.forEach((m, mi) => m.weeks.forEach((w, wi) => w.days.forEach((_, di) => {
    total++; if (isTaskDone(mi, wi, di)) done++;
  })));
  return { total, done };
}

function countMonthTasks(mi) {
  let total = 0, done = 0;
  roadmap[mi].weeks.forEach((w, wi) => w.days.forEach((_, di) => {
    total++; if (isTaskDone(mi, wi, di)) done++;
  }));
  return { total, done };
}

function countSQLDone() {
  let total = 0, done = 0;
  sqlQuestions.forEach((t, ti) => t.questions.forEach((_, qi) => {
    total++; if (isSQLDone(ti, qi)) done++;
  }));
  return { total, done };
}

// Streak calculation (rest days don't break streak)
function calculateStreaks() {
  const logs = getAllLogs();
  const today = todayStr();
  const activeDates = new Set();
  Object.keys(logs).forEach(d => { if (logs[d].hours > 0) activeDates.add(d); });
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("rest_") && localStorage.getItem(key) === "1") activeDates.add(key.slice(5));
  }
  const sorted = [...activeDates].sort();
  if (sorted.length === 0) return { current: 0, longest: 0 };

  let longest = 1, current = 1;
  for (let i = 1; i < sorted.length; i++) {
    const diff = (new Date(sorted[i]) - new Date(sorted[i - 1])) / 86400000;
    if (diff === 1) { current++; longest = Math.max(longest, current); }
    else { current = 1; }
  }
  longest = Math.max(longest, current);

  const last = sorted[sorted.length - 1];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  if (last !== today && last !== yesterday) current = 0;

  return { current, longest };
}

function totalHours() {
  return Object.values(getAllLogs()).reduce((s, l) => s + (l.hours || 0), 0);
}

function getAllDaysFlat() {
  const days = [];
  roadmap.forEach((m, mi) => m.weeks.forEach((w, wi) => w.days.forEach((day, di) => {
    days.push({ text: taskText(day), link: taskLink(day), mi, wi, di });
  })));
  return days;
}

// Weekly review
function getWeeklyReview(weekKey) {
  const d = localStorage.getItem("review_" + weekKey);
  return d ? JSON.parse(d) : null;
}
function saveWeeklyReview(weekKey, data) {
  localStorage.setItem("review_" + weekKey, JSON.stringify(data));
}

// Revision queue: tasks completed with low confidence
function getRevisionQueue() {
  const items = [];
  roadmap.forEach((m, mi) => m.weeks.forEach((w, wi) => w.days.forEach((day, di) => {
    if (isTaskDone(mi, wi, di) && getConfidence(mi, wi, di) > 0 && getConfidence(mi, wi, di) <= 2) {
      items.push({ text: taskText(day), link: taskLink(day), mi, wi, di, confidence: getConfidence(mi, wi, di) });
    }
  })));
  return items;
}

// ============================================================
// TAB NAVIGATION
// ============================================================
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("active");
  });
});

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  const { total, done } = countTasks();
  const streaks = calculateStreaks();
  const hours = totalHours();

  document.getElementById("streak-current").textContent = streaks.current;
  document.getElementById("streak-longest").textContent = streaks.longest;
  document.getElementById("total-hours").textContent = hours.toFixed(1);
  document.getElementById("pct-complete").textContent = Math.round((done / total) * 100) + "%";

  // Interview countdown
  const startDate = new Date(getStartDate());
  const applyDate = new Date(startDate.getTime() + 147 * 86400000); // Week 22 = apply start
  const daysUntil = Math.max(0, Math.ceil((applyDate - new Date()) / 86400000));
  document.getElementById("countdown-value").textContent = daysUntil;

  // Daily tip
  const dayNum = getDayNumber(todayStr());
  const monthIdx = Math.min(5, Math.floor((dayNum - 1) / 28));
  const tipArr = tips[monthIdx];
  document.getElementById("daily-tip").textContent = tipArr[(dayNum - 1) % tipArr.length];

  // Month progress bars
  const monthProgress = document.getElementById("month-progress");
  monthProgress.innerHTML = "";
  roadmap.forEach((month, mi) => {
    const { total: mT, done: mD } = countMonthTasks(mi);
    const pct = mT > 0 ? Math.round((mD / mT) * 100) : 0;
    monthProgress.innerHTML += `<div class="progress-row"><label>${month.title} (${mD}/${mT})</label><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
  });

  // Heatmap
  const heatmap = document.getElementById("heatmap");
  heatmap.innerHTML = "";
  const today = todayStr();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
    const log = getLog(d);
    const rest = isRestDay(d);
    let cls = "heatmap-cell";
    if (rest) cls += " rest";
    else if (log && log.hours >= 2) cls += " active";
    else if (log && log.hours > 0) cls += " partial";
    if (d === today) cls += " today";
    heatmap.innerHTML += `<div class="${cls}" title="${d}: ${rest ? 'Rest' : (log ? log.hours + 'h' : '—')}"></div>`;
  }

  // Revision queue
  const revQueue = getRevisionQueue();
  const revContainer = document.getElementById("revision-queue");
  if (revQueue.length > 0) {
    revContainer.innerHTML = `<h4>⚠ Needs Revision (low confidence)</h4>` +
      revQueue.slice(0, 8).map(item =>
        `<div class="rev-item"><span>${item.text}</span><span class="confidence-badge c${item.confidence}">${item.confidence}/5</span></div>`
      ).join("") +
      (revQueue.length > 8 ? `<p style="color:#64748b;font-size:0.8rem;margin-top:6px">+ ${revQueue.length - 8} more</p>` : "");
  } else {
    revContainer.innerHTML = `<p style="color:#64748b;font-size:0.85rem">Complete tasks and rate confidence — low-confidence items appear here for revision.</p>`;
  }

  renderWeeklyStatus();
}

function renderWeeklyStatus() {
  const container = document.getElementById("weekly-status");
  container.innerHTML = "";
  const startDate = new Date(getStartDate());
  const today = new Date(todayStr());
  let dayOffset = 0;

  roadmap.forEach((month, mi) => {
    month.weeks.forEach((week, wi) => {
      const weekDays = week.days.length;
      const weekStart = new Date(startDate.getTime() + dayOffset * 86400000);
      const weekEnd = new Date(startDate.getTime() + (dayOffset + weekDays - 1) * 86400000);
      dayOffset += weekDays;

      let wDone = 0;
      week.days.forEach((_, di) => { if (isTaskDone(mi, wi, di)) wDone++; });

      let statusClass, statusText;
      if (wDone === weekDays) { statusClass = "complete"; statusText = "Done"; }
      else if (today < weekStart) { statusClass = "on-track"; statusText = "Upcoming"; }
      else if (today > weekEnd && wDone < weekDays) { statusClass = "behind"; statusText = "Behind"; }
      else {
        const elapsed = Math.max(1, Math.ceil((today - weekStart) / 86400000));
        const expected = Math.floor((elapsed / weekDays) * weekDays * 0.7);
        statusClass = wDone >= expected ? "ahead" : "behind";
        statusText = wDone >= expected ? "On Track" : "Behind";
      }

      container.innerHTML += `<div class="week-status-row"><span style="flex:1;font-size:0.85rem">${month.title.split("—")[0].trim()} · ${week.title} (${wDone}/${weekDays})</span><span class="status-badge ${statusClass}">${statusText}</span></div>`;
    });
  });
}

// ============================================================
// TODAY TAB
// ============================================================
let viewingDay = getDayNumber(todayStr());

function renderToday() {
  const allDays = getAllDaysFlat();
  const dayIdx = viewingDay - 1;
  const titleEl = document.getElementById("today-title");
  const container = document.getElementById("today-tasks");
  container.innerHTML = "";

  if (dayIdx < 0 || dayIdx >= allDays.length) {
    titleEl.textContent = `Day ${viewingDay}`;
    container.innerHTML = "<p>No tasks for this day — outside plan range.</p>";
    return;
  }

  const startDate = new Date(getStartDate());
  const viewDate = new Date(startDate.getTime() + dayIdx * 86400000).toISOString().split("T")[0];
  titleEl.textContent = `Day ${viewingDay} of ${allDays.length} — ${viewDate}`;

  const rangeStart = Math.max(0, dayIdx - 1);
  const rangeEnd = Math.min(allDays.length - 1, dayIdx + 2);

  for (let i = rangeStart; i <= rangeEnd; i++) {
    const day = allDays[i];
    const checked = isTaskDone(day.mi, day.wi, day.di);
    const conf = getConfidence(day.mi, day.wi, day.di);
    const isCurrent = i === dayIdx;

    const row = document.createElement("div");
    row.className = "task-row" + (checked ? " done" : "") + (isCurrent ? " current" : "");

    const linkHtml = day.link ? ` <a href="${day.link}" target="_blank" rel="noopener" class="task-link" title="Open resource">↗</a>` : "";
    const confHtml = checked ? `<span class="confidence-stars" data-mi="${day.mi}" data-wi="${day.wi}" data-di="${day.di}" title="Click to update">${renderStars(conf)}</span>` : "";

    row.innerHTML = `
      <label class="task"><input type="checkbox" ${checked ? "checked" : ""} data-mi="${day.mi}" data-wi="${day.wi}" data-di="${day.di}"><span>${day.text}</span>${linkHtml}</label>
      <span class="task-meta">Day ${i + 1}</span>${confHtml}`;

    row.querySelector("input[type=checkbox]").onchange = (e) => {
      setTaskDone(day.mi, day.wi, day.di, e.target.checked);
      if (e.target.checked && getConfidence(day.mi, day.wi, day.di) === 0) {
        const c = prompt("How well did you understand this? (1-5)\n1 = Shaky  3 = OK  5 = Solid");
        if (c && c >= 1 && c <= 5) setConfidence(day.mi, day.wi, day.di, parseInt(c));
      }
      renderToday();
      renderDashboard();
    };

    const stars = row.querySelector(".confidence-stars");
    if (stars) {
      stars.onclick = () => {
        const c = prompt("Update confidence (1-5):");
        if (c && c >= 1 && c <= 5) { setConfidence(day.mi, day.wi, day.di, parseInt(c)); renderToday(); renderDashboard(); }
      };
    }
    container.appendChild(row);
  }

  // Past log
  const logCard = document.getElementById("past-log-card");
  const logDisplay = document.getElementById("past-log-display");
  const log = getLog(viewDate);
  if (log) {
    logCard.style.display = "block";
    logDisplay.innerHTML = `<p><strong>Hours:</strong> ${log.hours}h &nbsp;|&nbsp; <strong>Confidence:</strong> ${log.confidence || "—"}/5</p><p><strong>Notes:</strong> ${log.notes || "(none)"}</p>`;
  } else { logCard.style.display = "none"; }

  // Rest day button state
  const restBtn = document.getElementById("btn-rest-day");
  if (isRestDay(todayStr())) {
    restBtn.textContent = "Rest Day Marked ✓";
    restBtn.disabled = true;
  } else {
    restBtn.textContent = "Mark Today as Rest Day (1/week)";
    restBtn.disabled = false;
  }
}

function renderStars(n) {
  let s = "";
  for (let i = 1; i <= 5; i++) s += i <= n ? "★" : "☆";
  return s;
}

document.getElementById("btn-prev-day").onclick = () => { viewingDay = Math.max(1, viewingDay - 1); renderToday(); };
document.getElementById("btn-next-day").onclick = () => { viewingDay++; renderToday(); };
document.getElementById("btn-jump-today").onclick = () => { viewingDay = getDayNumber(todayStr()); renderToday(); };

// Rest day button
document.getElementById("btn-rest-day").onclick = () => {
  const td = todayStr();
  if (getRestDaysThisWeek(td) >= 1) {
    alert("You already used your rest day this week. Keep going!");
    return;
  }
  if (confirm("Mark today as a rest day? (Won't break your streak)")) {
    setRestDay(td);
    renderToday();
    renderDashboard();
  }
};

// Daily log save
document.getElementById("log-date").value = todayStr();
document.getElementById("btn-save-log").onclick = () => {
  const dateStr = document.getElementById("log-date").value;
  const hours = document.getElementById("log-hours").value;
  const notes = document.getElementById("log-notes").value;
  const confidence = document.getElementById("log-confidence").value;
  if (!dateStr) return;
  saveLog(dateStr, hours, notes, confidence);
  document.getElementById("log-hours").value = "";
  document.getElementById("log-notes").value = "";
  document.getElementById("log-confidence").value = "3";
  document.getElementById("save-msg").style.display = "inline";
  setTimeout(() => document.getElementById("save-msg").style.display = "none", 2000);
  renderDashboard();
};

document.getElementById("log-date").onchange = () => {
  const log = getLog(document.getElementById("log-date").value);
  if (log) {
    document.getElementById("log-hours").value = log.hours;
    document.getElementById("log-notes").value = log.notes;
    document.getElementById("log-confidence").value = log.confidence || 3;
  } else {
    document.getElementById("log-hours").value = "";
    document.getElementById("log-notes").value = "";
    document.getElementById("log-confidence").value = "3";
  }
};

// ============================================================
// ROADMAP TAB (collapsible months)
// ============================================================
function renderRoadmap() {
  const container = document.getElementById("roadmap-content");
  container.innerHTML = "";
  const allDays = getAllDaysFlat();
  document.getElementById("day-counter").textContent = `Day ${getDayNumber(todayStr())} of ${allDays.length}`;

  const currentDay = getDayNumber(todayStr());
  let dayOffset = 0;

  roadmap.forEach((month, mi) => {
    const { total: mT, done: mD } = countMonthTasks(mi);
    const monthStart = dayOffset + 1;
    const monthEnd = dayOffset + mT;
    const isCurrent = currentDay >= monthStart && currentDay <= monthEnd;
    dayOffset += mT;

    const sec = document.createElement("div");
    sec.className = "month-section card";

    const header = document.createElement("div");
    header.className = "month-header" + (isCurrent ? " current" : "");
    header.innerHTML = `<h2>${month.title} <span class="month-count">${mD}/${mT}</span></h2><span class="collapse-icon">${isCurrent ? "▼" : "▶"}</span>`;

    const body = document.createElement("div");
    body.className = "month-body";
    body.style.display = isCurrent ? "block" : "none";

    month.weeks.forEach((week, wi) => {
      let html = `<div class="week-section"><h4>${week.title}</h4>`;
      week.days.forEach((day, di) => {
        const checked = isTaskDone(mi, wi, di);
        const conf = getConfidence(mi, wi, di);
        const text = taskText(day);
        const link = taskLink(day);
        const linkBtn = link ? ` <a href="${link}" target="_blank" rel="noopener" class="task-link">↗</a>` : "";
        const confBadge = (checked && conf > 0) ? `<span class="confidence-badge c${conf}">${conf}</span>` : "";
        html += `<label class="task${checked ? ' done' : ''}"><input type="checkbox" ${checked ? "checked" : ""} data-mi="${mi}" data-wi="${wi}" data-di="${di}"><span>${text}</span>${linkBtn}${confBadge}</label>`;
      });
      html += `</div>`;
      body.innerHTML += html;
    });

    header.onclick = () => {
      const open = body.style.display === "block";
      body.style.display = open ? "none" : "block";
      header.querySelector(".collapse-icon").textContent = open ? "▶" : "▼";
    };

    sec.appendChild(header);
    sec.appendChild(body);
    container.appendChild(sec);

    sec.querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.onchange = (e) => {
        const { mi, wi, di } = e.target.dataset;
        setTaskDone(+mi, +wi, +di, e.target.checked);
        if (e.target.checked) {
          const c = prompt("Confidence? (1=shaky, 5=solid)");
          if (c && c >= 1 && c <= 5) setConfidence(+mi, +wi, +di, parseInt(c));
        }
        renderRoadmap();
        renderDashboard();
      };
    });
  });
}

// Start date
document.getElementById("start-date").value = getStartDate();
document.getElementById("btn-set-start").onclick = () => {
  const val = document.getElementById("start-date").value;
  if (val) { setStartDate(val); renderRoadmap(); renderDashboard(); renderToday(); }
};
if (!localStorage.getItem("startDate")) setStartDate(todayStr());

// ============================================================
// SQL PRACTICE TAB
// ============================================================
function renderSQL() {
  const container = document.getElementById("sql-content");
  container.innerHTML = "";
  const { total, done } = countSQLDone();
  document.getElementById("sql-progress").innerHTML = `<div class="progress-row"><label>Solved: ${done}/${total}</label><div class="progress-bar"><div class="progress-fill" style="width:${Math.round(done / total * 100)}%"></div></div></div>`;

  sqlQuestions.forEach((topic, ti) => {
    const sec = document.createElement("div");
    sec.className = "sql-topic card";
    let html = `<h4>${topic.topic}</h4>`;
    topic.questions.forEach((q, qi) => {
      const checked = isSQLDone(ti, qi);
      html += `<div class="sql-q"><input type="checkbox" ${checked ? "checked" : ""} data-ti="${ti}" data-qi="${qi}"><a href="${q.url}" target="_blank" rel="noopener">${q.title}</a><span class="difficulty ${q.difficulty}">${q.difficulty}</span></div>`;
    });
    sec.innerHTML = html;
    sec.querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.onchange = (e) => {
        localStorage.setItem(getSQLKey(+e.target.dataset.ti, +e.target.dataset.qi), e.target.checked ? "1" : "0");
        renderSQL();
      };
    });
    container.appendChild(sec);
  });
}

// ============================================================
// RESOURCES TAB (YouTube videos per month)
// ============================================================
function isVideoWatched(mi, si, vi) { return localStorage.getItem(`vid_${mi}_${si}_${vi}`) === "1"; }
function setVideoWatched(mi, si, vi, val) { localStorage.setItem(`vid_${mi}_${si}_${vi}`, val ? "1" : "0"); }

function countVideos() {
  let total = 0, done = 0;
  youtubeResources.forEach((m, mi) => m.sections.forEach((s, si) => s.videos.forEach((_, vi) => {
    total++; if (isVideoWatched(mi, si, vi)) done++;
  })));
  return { total, done };
}

function renderResources() {
  const container = document.getElementById("resources-content");
  container.innerHTML = "";

  const { total, done } = countVideos();
  document.getElementById("video-progress").innerHTML = `<div class="progress-row"><label>Watched: ${done}/${total}</label><div class="progress-bar"><div class="progress-fill" style="width:${Math.round(done / total * 100)}%"></div></div></div>`;

  youtubeResources.forEach((monthData, mi) => {
    const card = document.createElement("div");
    card.className = "card resource-month";
    let html = `<div class="resource-month-header"><h3>${monthData.month}</h3></div>`;

    monthData.sections.forEach((section, si) => {
      html += `<div class="resource-section"><h4>${section.topic}</h4><div class="video-grid">`;
      section.videos.forEach((video, vi) => {
        const watched = isVideoWatched(mi, si, vi);
        html += `<div class="video-card${watched ? ' watched' : ''}">
          <input type="checkbox" class="video-check" data-mi="${mi}" data-si="${si}" data-vi="${vi}" ${watched ? "checked" : ""}>
          <a href="${video.url}" target="_blank" rel="noopener" class="video-link">
            <span class="video-icon">▶</span>
            <span class="video-info"><span class="video-title">${video.title}</span><span class="video-duration">${video.duration}</span></span>
          </a>
        </div>`;
      });
      html += `</div></div>`;
    });

    card.innerHTML = html;
    card.querySelectorAll(".video-check").forEach(cb => {
      cb.onchange = (e) => {
        setVideoWatched(+e.target.dataset.mi, +e.target.dataset.si, +e.target.dataset.vi, e.target.checked);
        renderResources();
      };
    });
    container.appendChild(card);
  });
}

// ============================================================
// WEEKLY REVIEW
// ============================================================
function populateWeekSelector() {
  const sel = document.getElementById("review-week");
  if (!sel) return;
  sel.innerHTML = "";
  const currentDay = getDayNumber(todayStr());
  let dayOffset = 0;
  roadmap.forEach((month, mi) => {
    month.weeks.forEach((week, wi) => {
      const weekStart = dayOffset + 1;
      dayOffset += week.days.length;
      const opt = document.createElement("option");
      opt.value = `${mi}_${wi}`;
      opt.textContent = `${month.title.split("—")[0].trim()} · ${week.title}`;
      if (currentDay >= weekStart && currentDay <= dayOffset) opt.selected = true;
      sel.appendChild(opt);
    });
  });
  sel.onchange = () => {
    const review = getWeeklyReview(sel.value);
    document.getElementById("review-good").value = review ? review.good || "" : "";
    document.getElementById("review-bad").value = review ? review.bad || "" : "";
    document.getElementById("review-next").value = review ? review.next || "" : "";
  };
  sel.onchange();
}

document.getElementById("btn-save-review").onclick = () => {
  const sel = document.getElementById("review-week");
  const good = document.getElementById("review-good").value;
  const bad = document.getElementById("review-bad").value;
  const next = document.getElementById("review-next").value;
  if (!good && !bad && !next) return;
  saveWeeklyReview(sel.value, { good, bad, next, date: todayStr() });
  document.getElementById("review-save-msg").style.display = "inline";
  setTimeout(() => document.getElementById("review-save-msg").style.display = "none", 2000);
};

// ============================================================
// EXPORT / IMPORT
// ============================================================
document.getElementById("btn-export").onclick = () => {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    data[key] = localStorage.getItem(key);
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `de-roadmap-backup-${todayStr()}.json`; a.click();
  URL.revokeObjectURL(url);
};

document.getElementById("btn-import").onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
      document.getElementById("import-msg").style.display = "inline";
      setTimeout(() => location.reload(), 1000);
    } catch (err) { alert("Invalid backup file"); }
  };
  reader.readAsText(file);
};

// ============================================================
// INITIALIZE
// ============================================================
renderDashboard();
renderToday();
renderRoadmap();
renderSQL();
renderResources();
populateWeekSelector();
