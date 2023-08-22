import { Button, TextField, Typography } from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { _TodoService } from "~/services/todo/todo.query.service";
import { TailwindLoader } from "~/components/shared/TailwindLoader";

const FormSchema = yup
  .object({
    title: yup.string().required().min(2).max(50),
    content: yup.string().required().min(2),
    // type: yup.string().required(),
  })
  .required();

export type Form = yup.InferType<typeof FormSchema>;

export const TodoUpdate2 = () => {
  const navigate = useNavigate();

  const { id } = useParams();
  const { data, isLoading } = _TodoService.show().useQuery(id ?? '')
  const invalidate = _TodoService.show().invalidate

  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: yupResolver(FormSchema),
    defaultValues: {
      'title': data?.data.response.title,
      'content': data?.data.response.content,
    }
  });
  const { errors } = formState;

  // useEffect(() => {
  //   setValue('title', data?.data.response.title ?? '')
  //   setValue('content', data?.data.response.content ?? '')
  // }, []);

  const { mutate: updateProduct } = _TodoService.update().useMutation({
    onSuccess: () => {
      toast.success("Project updated successfully");
      navigate('/dashboard/products');
      invalidate();
    },
  })

  function onSubmit(input: Form) {
    updateProduct({ id: data?.data.response.id, ...input });
  }

  const handleCancel = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (<TailwindLoader />)
  }

  return (
    <div className="">
      <div className="box-style mb-20 pb-16 pt-6 rounded-t-2xl w-full">
        <Typography variant="h6" color="primary">
          update Product
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-wraper mt-16">
            <div className="left-form">
              <Typography variant="h6" className=" pb-6" color="primary">
                Device Information
              </Typography>
            </div>
            <div className="right-form -mt-4">
              <div className="form-row">
                <div className="text-input-container w-5/12">
                  <TextField
                    error={!!errors.title?.message?.toString()}
                    {...register("title")}
                    label="Title *"
                    variant="standard"
                    helperText={
                      errors.title?.message?.toString() ?? "Enter title"
                    }
                  />
                </div>
              </div>
              <div className="form-row mt-10 ">
                <div className="text-input-container w-5/12">
                  <TextField
                    error={!!errors.content?.message?.toString()}
                    {...register("content")}
                    label="content *"
                    variant="standard"
                    helperText={
                      errors.content?.message?.toString() ?? "Enter content"
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-x-5 mt-20">
            <Button
              type="button"
              onClick={handleCancel}
              sx={{ paddingX: 7, paddingY: 1 }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              sx={{ paddingX: 7, paddingY: 1 }}
              variant="contained"
            >
              update
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
