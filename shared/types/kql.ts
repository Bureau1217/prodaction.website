/** Requête KQL (https://github.com/getkirby/kql). */
export interface KqlQueryRequest {
  query: string
  select?: KqlSelect
  pagination?: { page?: number; limit?: number }
}

export type KqlSelect = string[] | { [key: string]: boolean | string | KqlNestedQuery }

export interface KqlNestedQuery {
  query?: string
  select?: KqlSelect
  pagination?: { page?: number; limit?: number }
}

/** Forme renvoyée par KQL pour une collection avec `pagination`. */
export interface KqlPaginated<T> {
  data: T[]
  pagination: {
    page: number
    pages: number
    offset: number
    limit: number
    total: number
  }
}
