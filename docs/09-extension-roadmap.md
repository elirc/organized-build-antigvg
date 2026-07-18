# Extension Roadmap

This MVP serves as a learning foundation. A real EOR platform would need the following extensions:

## 1. Real Document Storage
Currently, document uploads are simulated metadata updates. This needs to be integrated with AWS S3, Google Cloud Storage, or Azure Blob Storage, along with pre-signed URLs for secure access.

## 2. Background Jobs & Workflow Engine
Payroll generation, report compilation, and sending bulk emails should not happen synchronously. A message queue (RabbitMQ, Redis + BullMQ, Kafka) is needed to process these jobs in the background.

## 3. Webhooks & Integrations
Client companies need to synchronize data with their internal HRIS (Workday, BambooHR). We need an outbound webhook system and public API keys.

## 4. Advanced Compliance Engine
Instead of static rules, the compliance engine should be a rule-based system (e.g., using a rules engine library) that evaluates worker country, visa status, and role to dynamically generate required documents.

## 5. Analytics & Reporting
Integrate a proper analytics pipeline (e.g., Snowflake, dbt, Looker) or build materialized views in PostgreSQL for complex payroll and workforce reporting.

## 6. Microservice Extraction
As the team grows, the `Payroll` module is the most likely candidate for extraction into a separate microservice, as it has high security and performance isolation requirements.
