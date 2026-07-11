import { makeStore } from "@/store/store";
import { Provider } from "react-redux";

export default function StoreWrapper({ children, user }) {
  const store = makeStore({ user });
  return <Provider store={store}>{children}</Provider>;
}
