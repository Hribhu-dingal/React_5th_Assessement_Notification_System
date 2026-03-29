import { useDispatch } from "react-redux";
import { addNotification } from "../store/slice/notification.slice";
import { v4 as uuidv4 } from "uuid";

export const useNotification = () => {
  const dispatch = useDispatch();

  const notify = (message: string, type: any ) => {
    dispatch(
      addNotification({
        id: uuidv4(),
        message,
        type,
      })
    );
  };

  return { notify };
};