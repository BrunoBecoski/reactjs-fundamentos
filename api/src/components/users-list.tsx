import useUsers from "../hooks/use-users";

function UsersList() {
  const { users, isLoadingUsers } = useUsers();

  if (isLoadingUsers) {
    return <div>Carregando todos os usuários...</div>;
  }

  return (
    <ul className="space-y-4 text-center bg-(--background) shadow-(--shadow) rounded-2xl p-14 w-fit mx-auto mb-20">
      {users.map((user) => (
        <li key={user.id}>
          <i className="text-xl">
            Nome: <b>{user.name}</b> / Username: <b>{user.id}</b>
          </i>
        </li>
      ))}
    </ul>
  );
}

export default UsersList;
