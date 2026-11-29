import React from "react";

import useUser from "../hooks/use-user";
import type { UserType } from "../models/user";

function UserNewForm() {
  const { createUser, userRequestStatus } = useUser();

  const formRef = React.useRef<HTMLFormElement>(null);

  async function handleSubmit(event: React.SubmitEvent) {
    event.preventDefault();

    if (!formRef.current) {
      return;
    }

    const data = new FormData(formRef.current);

    const payload: UserType = {
      id: data.get("id").toString(),
      name: data.get("name").toString(),
    };

    await createUser(payload);
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 bg-(--background) shadow-(--shadow) rounded-2xl p-14 w-fit mx-auto mb-20"
    >
      <div>
        <input
          placeholder="Username"
          name="id"
          required
          className="rounded-xl p-3 outline-none text-(--text) bg-linear-(--gradient) focus:bg-linear-(--gradient-hover) shadow-(--shadow) bg-(--background)"
        />
      </div>

      <div>
        <input
          placeholder="Nome"
          name="name"
          required
          className="rounded-xl p-3 outline-none text-(--text) bg-linear-(--gradient) focus:bg-linear-(--gradient-hover) shadow-(--shadow) bg-(--background)"
        />
      </div>

      <div>
        <button
          type="submit"
          disabled={userRequestStatus === "saving"}
          className="flex items-center justify-center rounded-xl p-3 cursor-pointer bg-(--primary) text-(--text) bg-linear-(--gradient) hover:bg-linear-(--gradient-hover) shadow-(--shadow) w-full"
        >
          {userRequestStatus === "saving" ? "Criando..." : "Criar usuário"}
        </button>
      </div>
    </form>
  );
}

export default UserNewForm;
