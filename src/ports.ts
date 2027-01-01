/** Default port for FTP control connections. */
export const PORT_FTP = 21;
/** Default port for SSH. */
export const PORT_SSH = 22;
/** Default port for SMTP relay. */
export const PORT_SMTP = 25;
/** Default port for DNS. */
export const PORT_DNS = 53;
/** Default port for HTTP. */
export const PORT_HTTP = 80;
/** Default port for POP3. */
export const PORT_POP3 = 110;
/** Default port for NTP. */
export const PORT_NTP = 123;
/** Default port for IMAP. */
export const PORT_IMAP = 143;
/** Default port for LDAP. */
export const PORT_LDAP = 389;
/** Default port for HTTPS. */
export const PORT_HTTPS = 443;
/** Default port for SMTP submission over implicit TLS. */
export const PORT_SMTPS = 465;
/** Default port for SMTP message submission. */
export const PORT_SMTP_SUBMISSION = 587;
/** Default port for LDAP over TLS. */
export const PORT_LDAPS = 636;
/** Default port for IMAP over TLS. */
export const PORT_IMAPS = 993;
/** Default port for POP3 over TLS. */
export const PORT_POP3S = 995;

/** Default port for Microsoft SQL Server. */
export const PORT_MSSQL = 1433;
/** Default port for MySQL. */
export const PORT_MYSQL = 3306;
/** Default port for PostgreSQL. */
export const PORT_POSTGRESQL = 5432;
/** Default port for Redis. */
export const PORT_REDIS = 6379;
/** Default port for Memcached. */
export const PORT_MEMCACHED = 11_211;
/** Default port for MongoDB. */
export const PORT_MONGODB = 27_017;

/** Default network ports for common protocols and services. */
export enum Port {
  FTP = PORT_FTP,
  SSH = PORT_SSH,
  SMTP = PORT_SMTP,
  DNS = PORT_DNS,
  HTTP = PORT_HTTP,
  POP3 = PORT_POP3,
  NTP = PORT_NTP,
  IMAP = PORT_IMAP,
  LDAP = PORT_LDAP,
  HTTPS = PORT_HTTPS,
  SMTPS = PORT_SMTPS,
  SMTP_SUBMISSION = PORT_SMTP_SUBMISSION,
  LDAPS = PORT_LDAPS,
  IMAPS = PORT_IMAPS,
  POP3S = PORT_POP3S,

  MSSQL = PORT_MSSQL,
  MYSQL = PORT_MYSQL,
  POSTGRESQL = PORT_POSTGRESQL,
  REDIS = PORT_REDIS,
  MEMCACHED = PORT_MEMCACHED,
  MONGODB = PORT_MONGODB,
}
