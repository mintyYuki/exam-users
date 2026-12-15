import { useGetUsersQuery } from '../api/usersApi';
import { UserCard } from '../components/UserCard';

export function UsersListPage() {
  const { data, isLoading, isError } = useGetUsersQuery();

  if (isLoading) {
    return <div className="status">loading users list...</div>;
  }

  if (isError || !data) {
    return <div className="status error">error while loading users.</div>;
  }

  return (
    <main className="container">
      <h1>users</h1>
      <div className="grid">
        {data.users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </main>
  );
}