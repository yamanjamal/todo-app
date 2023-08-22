import EditIcon from "@mui/icons-material/Edit";
import { IconButton } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import { Todo } from "~/services/todo/todo.types";
import { UseMutateFunction } from "@tanstack/react-query";

export const TodosTable = ({ ads, deleteTodo }: { ads: Todo[] | undefined, deleteTodo: UseMutateFunction<string, unknown, any, unknown> }) => {
  const navigate = useNavigate();

  return (
    <TableContainer>
      <Table sx={{ minWidth: 650 }} stickyHeader aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>title</TableCell>
            <TableCell align="center">content</TableCell>
            <TableCell align="center">controls</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {ads?.map((ad: Todo) => (
            <TableRow
              key={ad.id}
              hover
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="ad">
                {ad.title}
              </TableCell>
              <TableCell align="center">{ad.content}</TableCell>
              <TableCell align="center">
                <IconButton
                  onClick={() => navigate(`show/${ad.id}`)}
                  color="primary"
                  size="small"
                >
                  <VisibilityIcon fontSize="small" />
                </IconButton>
                <IconButton
                  onClick={() => navigate(`update/${ad.id}`)}
                  size="small"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton color="error" size="small"
                  onClick={() => deleteTodo(ad.id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
