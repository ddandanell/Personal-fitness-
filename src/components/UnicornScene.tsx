type UnicornSceneProps = {
  projectId?: string
}

/** Optional Unicorn Studio mount. The homepage keeps this slot even when no project id is configured. */
export function UnicornScene({ projectId }: UnicornSceneProps) {
  if (!projectId) {
    return <div className="pf-unicorn-slot" data-unicorn-slot="empty" aria-hidden="true" />
  }
  return <div className="pf-unicorn-slot" data-us-project={projectId} aria-hidden="true" />
}
