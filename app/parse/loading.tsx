export default function ParseLoading() {
  return (
    <div className="page">
      <section className="container parse-page">
        <div className="parse-page__top">
          <div className="skeleton skeleton-back" />
        </div>
        <div className="parse-result">
          <div className="parse-result__summary">
            <div className="skeleton skeleton-avatar" />
            <div className="parse-result__summary-body">
              <div className="skeleton skeleton-chip" />
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-meta" />
            </div>
          </div>
          <div className="parse-group">
            <div className="parse-group__header">
              <div className="skeleton skeleton-icon" />
              <div className="skeleton skeleton-label" />
            </div>
            <div className="parse-group__body">
              <div className="skeleton skeleton-video" />
              <div className="parse-group__controls">
                <div className="skeleton skeleton-label" />
                <div className="skeleton skeleton-actions" />
                <div className="skeleton skeleton-actions" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
