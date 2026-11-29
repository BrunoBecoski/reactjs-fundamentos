import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import UserInfo from "./components/user-info";
import UserNewForm from "./components/user-new-form";
import UsersList from "./components/users-list";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-row items-start gap-5">
        <UserInfo />
        <UserNewForm />
        <UsersList />
      </div>
    </QueryClientProvider>
  );
}

export default App;
