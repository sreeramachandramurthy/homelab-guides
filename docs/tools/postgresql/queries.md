# Queries

## Get All Table Grants and Table Owners

This query lists every table in the current database. It shows the table owner, grantee, grantor, and specific privileges, such as `SELECT` or `INSERT`.

```sql
SELECT 
    t.table_schema,
    t.table_name,
    pg_catalog.pg_get_userbyid(c.relowner) AS table_owner,
    g.grantor,
    g.grantee,
    g.privilege_type,
    g.is_grantable
FROM 
    information_schema.tables t
JOIN 
    pg_catalog.pg_class c ON c.relname = t.table_name
JOIN 
    pg_catalog.pg_namespace n ON n.oid = c.relnamespace AND n.nspname = t.table_schema
JOIN 
    information_schema.role_table_grants g ON g.table_schema = t.table_schema AND g.table_name = t.table_name
WHERE 
    t.table_schema NOT IN ('pg_catalog', 'information_schema')
ORDER BY 
    t.table_schema, t.table_name;
```

## Find All Permissions for a Specific User

To audit one user's table privileges across the current database, filter the standard `role_table_grants` table:

```sql
SELECT 
    table_schema, 
    table_name, 
    privilege_type,
    grantor,
    is_grantable
FROM 
    information_schema.role_table_grants 
WHERE 
    grantee = 'YOUR_USER_NAME';
```

## Find Everything Owned by a Specific User

To list databases or schemas owned by a specific role:

```sql
-- List all databases owned by users
SELECT 
    r.rolname AS user_name, 
    d.datname AS database_owned
FROM 
    pg_catalog.pg_roles r
JOIN 
    pg_catalog.pg_database d ON d.datdba = r.oid
ORDER BY 
    user_name;
```

## Update User Password

```sql
ALTER USER username WITH PASSWORD 'your_new_password';
```

:::tip

Wrap the password in single quotes and end the statement with a semicolon.

:::

## Grant Schema Permissions

```sql
-- Connect to your specific database first, then run:
GRANT USAGE, CREATE ON SCHEMA public TO your_database_user;
```

## Grant Table Permissions

If the user also needs access to existing or future tables in the schema, run these additional commands:

```sql
-- Grant permissions on all existing tables and sequences
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_database_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_database_user;

-- Ensure future tables automatically grant permissions to this user
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL PRIVILEGES ON TABLES TO your_database_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL PRIVILEGES ON SEQUENCES TO your_database_user;
```

:::note

Replace `your_database_user` with the actual username.

:::

## List all Databases

```sql
SELECT datname FROM pg_database WHERE datistemplate = false;
```

## Extensions

To find which PostgreSQL databases have the PostGIS spatial extension installed, run this query:

```sql
SELECT DISTINCT t.extname, d.datname 
FROM pg_database d
LEFT JOIN pg_extension t ON true
WHERE d.datistemplate = false 
  AND t.extname = 'postgis';
```
