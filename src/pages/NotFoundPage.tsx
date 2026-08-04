import SystemScreen from "../components/system/SystemScreen";

function NotFoundPage() {
  return (
    <SystemScreen
      label="404 — Page not found"
      title="This page is not part of the edit."
      description="The link may be incomplete, or the page may have moved. The portfolio homepage is still right where it should be."
    >
      <a className="button button--dark" href="/">
        Return home
      </a>
    </SystemScreen>
  );
}

export default NotFoundPage;
