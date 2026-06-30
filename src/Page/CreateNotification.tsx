import { useNavigate } from "react-router-dom";
import NotificationForm from "../Components/NotificationForm";
import { useNotification } from "../context/NotificationContext";
import { teammates } from "../Data/Notification";

const CreateNotification = () => {
  const navigate = useNavigate();

  const { addNotification } = useNotification();

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-3xl rounded-xl bg-white shadow-lg">
        <div className="border-b p-6">
          <h1 className="text-3xl font-bold">Create Notification</h1>
        </div>

        <NotificationForm
          teammates={teammates}
          createdBy="Harsh"
          onSubmit={(notification) => {
            addNotification(notification);
            navigate("/");
          }}
          onClose={() => navigate("/")}
        />
      </div>
    </div>
  );
};

export default CreateNotification;
