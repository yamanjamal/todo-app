import { QueryFunctionContext } from '@tanstack/react-query';
import axios from 'axios';
import { PagesOf } from '~/interfaces/common';
import { Todo } from './todo.types';

const PATH = '/todos';

/**
 * Description
 * - this service contains all of `project` end-points
 * @deprecated this service is deprecated, please use the query service instead you'll find it in the same folder 
 */
export const _TodoService = {
  index: (params?: any) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<PagesOf<Todo>>(`${PATH}`, { signal, params }),
    queryKey: ['todos', params]
  }),
  show: (id: string) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<Todo>(`${PATH}/show/${id}`, { signal }),
    queryKey: ['todo', id]
  }),
  my_todos: (params?: any) => ({
    queryFn: <T = never>({ signal }: QueryFunctionContext<T[], any>) => axios.get<PagesOf<Todo>>(`${PATH}/my_products`, { signal, params }),
    queryKey: ['my_todos', params]
  }),
  store: (data: any) => {
    return axios.post<never>(`${PATH}`, data)
  },
  update: (id: string) => (data: any) => {
    return axios.put<never>(`${PATH}/${id}`, data)
  },
  delete: (id: number) => {
    return axios.delete<never>(`${PATH}/delete/${id}`)
  },
};
