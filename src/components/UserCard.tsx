import { Link } from 'react-router-dom';
import type { User } from '../types/user';

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Link to={`/users/${user.id}`} className="card">
      <img src={user.image} alt={`${user.firstName} ${user.lastName}`} className="avatar" />
      <div className="card-body">
        <h3>{user.firstName} {user.lastName}</h3>
        <p className="role">{user.company.title} - {user.company.department}</p>
        <p className="email">{user.email}</p>
      </div>
    </Link>
  );
}