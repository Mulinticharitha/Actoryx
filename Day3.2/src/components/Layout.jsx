import Sidebar from "./Sidebar";

function Layout({ children }) {
  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        {children}
      </div>
    </div>
  );
}

export default Layout;