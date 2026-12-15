import { Link, useParams } from 'react-router-dom';
import { useGetUserByIdQuery } from '../api/usersApi';

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, isError } = useGetUserByIdQuery(id ?? '', {
    skip: !id,
  });

  if (isLoading) {
    return <div className="status">loading profile...</div>;
  }

  if (isError || !user) {
    return (
      <div className="container">
        <div className="status error">failed to load user data</div>
        <Link to="/" className="back-link">back to home</Link>
      </div>
    );
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">back to home</Link>
      <div className="detail-card">
        <img src={user.image} alt={`${user.firstName} ${user.lastName}`} className="detail-avatar" />
        <div className="detail-info">
          <h1>{user.firstName} {user.lastName}</h1>
          <p className="role">{user.company.title} ({user.company.department})</p>
          <ul className="info-list">
            <li><strong>email:</strong> {user.email}</li>
            <li><strong>phone:</strong> {user.phone}</li>
            <li><strong>age:</strong> {user.age}</li>
            <li>
              <strong>address:</strong> {user.address.country}, {user.address.state}, {user.address.city}, {user.address.address}
            </li>
            <li><strong>company:</strong> {user.company.name}</li>
            <li><strong>university:</strong> {user.university}</li>
          </ul>
        </div>
      </div>
    </main>
  );
}