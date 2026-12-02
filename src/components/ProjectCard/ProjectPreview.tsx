import { useI18n } from "../../i18n";

type ProjectPreviewProps = {
  variant: "sentinelops" | "taskflow";
};

const CHART_BARS = [38, 54, 43, 68, 49, 73, 58, 82, 65, 57, 76, 63];

function SentinelOpsPreview() {
  const { t } = useI18n();

  return (
    <div className="mock mock--sentinelops" aria-hidden="true">
      <div className="mock__bar">
        <span className="mock__bar-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__bar-title">
          {t("projects.preview.sentinelops")}
        </span>
        <span className="mock__bar-badge" />
      </div>

      <div className="mock__app">
        <aside className="mock__side">
          <span className="mock__brand">S</span>
          <span className="mock__nav-item is-active" />
          <span className="mock__nav-item" />
          <span className="mock__nav-item" />
          <span className="mock__nav-item" />
          <span className="mock__nav-item" />
        </aside>

        <div className="mock__main">
          <div className="mock__heading">
            <span className="mock-line mock-line--lg" />
            <span className="mock-line mock-line--xs" />
          </div>

          <div className="mock__kpis">
            {[0, 1, 2].map((item) => (
              <div className="mock__kpi" key={item}>
                <span className="mock-line mock-line--xs" />
                <span className="mock-line mock-line--md" />
                <span className="mock__kpi-bar" />
              </div>
            ))}
          </div>

          <div className="mock__chart">
            <div className="mock__chart-head">
              <span className="mock-line mock-line--sm" />
              <span className="mock-line mock-line--xs" />
            </div>
            <div className="mock__bars">
              {CHART_BARS.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className={index === 7 ? "is-highlighted" : undefined}
                />
              ))}
            </div>
          </div>

          <div className="mock__rows">
            <div className="mock__row">
              <span className="mock__alert-dot" />
              <span className="mock-line mock-line--md" />
              <span className="mock-line mock-line--xs" />
            </div>
            <div className="mock__row">
              <span className="mock__alert-dot mock__alert-dot--amber" />
              <span className="mock-line mock-line--sm" />
              <span className="mock-line mock-line--xs" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskFlowPreview() {
  const { t } = useI18n();

  return (
    <div className="mock mock--taskflow" aria-hidden="true">
      <div className="mock__bar">
        <span className="mock__bar-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__bar-title">{t("projects.preview.taskflow")}</span>
        <span className="mock__bar-badge" />
      </div>

      <div className="mock__board">
        <div className="mock__column">
          <div className="mock__col-head">
            <span className="mock-line mock-line--sm" />
            <span className="mock__count" />
          </div>
          <div className="mock__task">
            <span className="mock-tag" />
            <span className="mock-line mock-line--md" />
            <span className="mock-line mock-line--xs" />
          </div>
          <div className="mock__task">
            <span className="mock-tag mock-tag--amber" />
            <span className="mock-line mock-line--sm" />
            <span className="mock-line mock-line--xs" />
          </div>
          <div className="mock__task">
            <span className="mock-tag mock-tag--green" />
            <span className="mock-line mock-line--md" />
          </div>
        </div>

        <div className="mock__column">
          <div className="mock__col-head">
            <span className="mock-line mock-line--sm" />
            <span className="mock__count" />
          </div>
          <div className="mock__task">
            <span className="mock-tag mock-tag--amber" />
            <span className="mock-line mock-line--md" />
            <span className="mock-line mock-line--sm" />
          </div>
          <div className="mock__task">
            <span className="mock-tag" />
            <span className="mock-line mock-line--md" />
            <span className="mock-line mock-line--xs" />
            <span className="mock-line mock-line--xs" />
          </div>
        </div>

        <div className="mock__column">
          <div className="mock__col-head">
            <span className="mock-line mock-line--sm" />
            <span className="mock__count" />
          </div>
          <div className="mock__task">
            <span className="mock-tag mock-tag--green" />
            <span className="mock-line mock-line--sm" />
          </div>
          <div className="mock__task">
            <span className="mock-tag" />
            <span className="mock-line mock-line--md" />
            <span className="mock-line mock-line--xs" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  const { t } = useI18n();

  return (
    <div className="preview">
      {variant === "sentinelops" ? <SentinelOpsPreview /> : <TaskFlowPreview />}
      <span className="preview__caption">{t("projects.preview.caption")}</span>
    </div>
  );
}
