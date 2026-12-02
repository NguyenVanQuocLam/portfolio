import sentinelOpsScreenshot from "../../assets/images/screenshot-sentinelops.jpg";
import taskFlowScreenshot from "../../assets/images/screenshot-taskflow.jpg";
import { useI18n } from "../../i18n";

type ProjectPreviewProps = {
  variant: "sentinelops" | "taskflow";
};

const PREVIEWS = {
  sentinelops: {
    src: sentinelOpsScreenshot,
    altKey: "projects.preview.sentinelopsAlt",
  },
  taskflow: {
    src: taskFlowScreenshot,
    altKey: "projects.preview.taskflowAlt",
  },
} as const;

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  const { t } = useI18n();
  const preview = PREVIEWS[variant];

  return (
    <figure className="preview">
      <div className="preview__frame">
        <img
          className="preview__image"
          src={preview.src}
          alt={t(preview.altKey)}
          width="1280"
          height="584"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="preview__caption">
        {t("projects.preview.caption")}
      </figcaption>
    </figure>
  );
}
