import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import StaffCard from "../../components/staff/StaffCard";
import StaffSideMenu from "../../components/staff/StaffSideMenu";
import InnerContactCard from "../../components/InnerContactCard";
import { fetchDepartment } from "../../api/staffApi";
import "./DepartmentCommunity.css";

export default function DepartmentCommunity() {
  const { deptId } = useParams();

  const [department, setDepartment] = useState(null);
  const [loading, setLoading]       = useState(true);
  const [notFound, setNotFound]     = useState(false);


  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    fetchDepartment(deptId)
      .then(setDepartment)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [deptId]);

  if (!loading && notFound) {
    return <Navigate to="/staff" replace />;
  }

  return (
    <main className="dcp-page">
      <section className="dcp-body">
        <div className="dcp-container">
          <div className="dcp-layout">
            <section className="dcp-main">

              {loading && (
                <div style={{ padding: "60px 0", display: "flex", justifyContent: "center" }}>
                  <div className="news-spinner" />
                </div>
              )}

              {!loading && department && (
                <>
                  <h1 className="dcp-title">{department.title}</h1>
                  <div className="dcp-grid">
                    {department.members.map((member) => (
                      <StaffCard
                        key={`${member.name}-${member.id || member.order}`}
                        member={member}
                      />
                    ))}
                  </div>
                </>
              )}
            </section>

            <aside className="dcp-side">
              <StaffSideMenu prefix="dcp" />
              <InnerContactCard />
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
