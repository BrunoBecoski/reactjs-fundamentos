import React from "react";

import useUser from "../hooks/use-user";

export default function UserInfo() {
  const { user, userRequestStatus, getUser } = useUser();

  React.useEffect(() => {
    getUser("hel");
  }, [getUser]);

  if (userRequestStatus === "loading") {
    return <div>Carregando usuário</div>;
  }

  return (
    <ul className="space-y-4 text-center bg-(--background) shadow-(--shadow) rounded-2xl p-14 w-fit mx-auto mb-20">
      <li>
        <i className="text-xl">
          Nome: <b>{user?.name}</b>
        </i>
      </li>
      <li>
        <i className="text-xl">
          Username (id): <b>{user?.id}</b>
        </i>
      </li>
    </ul>
  );
}
