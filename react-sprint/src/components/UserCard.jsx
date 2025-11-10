export default function UserCard({ name, role }) {
  return (
    <div style={{border: "1px solid #ddd", padding: 12, borderRadius: 8, marginTop: 12}}>
      <h3>{name}</h3>
      <small>{role}</small>
    </div>
  );
}
