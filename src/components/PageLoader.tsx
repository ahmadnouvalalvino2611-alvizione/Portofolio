import { profile } from "../data/portfolio";

type PageLoaderProps = {
  isVisible: boolean;
};

export default function PageLoader({ isVisible }: PageLoaderProps) {
  return (
    <div className={`page-loader ${isVisible ? "is-visible" : "is-hidden"}`} aria-hidden={!isVisible}>
      <div className="page-loader__content">
        <strong>{profile.name}</strong>
        <span />
      </div>
    </div>
  );
}
