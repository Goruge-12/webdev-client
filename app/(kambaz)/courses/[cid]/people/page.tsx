import { findUsersForCourse } from "../../enrollmentsClient";

export const dynamic = "force-dynamic";

type User = {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  section?: string;
};

export default async function People({
  params,
}: {
  params: Promise<{ cid: string }>;
}) {
  const { cid } = await params;

  const users: User[] = await findUsersForCourse(cid);

  return (
    <div id="wd-people">
      <h3>People</h3>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Login ID</th>
            <th>Role</th>
            <th>Section</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.firstName} {user.lastName}</td>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>{user.section ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
