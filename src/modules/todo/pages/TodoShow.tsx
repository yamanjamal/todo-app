import { useParams } from "react-router-dom";
import { TailwindLoader } from "~/components/shared/TailwindLoader";
import { _TodoService } from "~/services/todo/todo.query.service";


export const TodoShow = () => {

  const { id } = useParams();
  const { data, isLoading } = _TodoService.show().useQuery(id ?? '')

  if (isLoading) {
    return (<TailwindLoader />)
  }

  return <div>{data?.data.response.title}</div>;
};
