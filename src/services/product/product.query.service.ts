/* eslint-disable react-hooks/rules-of-hooks */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";
import { MutationServiceOptions, QueryServiceOptions } from "~/interfaces/common";

// import { PagesOf } from 'interfaces/common';
import { Product } from './product.types';

const prefix = "/api/ads";

export const _ProductService = {
    index: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix + 'es';
        return {
            useQuery: (payload?: any, options?: QueryServiceOptions<AxiosResponse<{ data: Product[] }>>) => useQuery(
                [queryKey, payload],
                ({ signal }) => axios.get(`${prefix}`, { signal, params: payload }),
                options
            ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }
    },
    show: () => {
        const queryClient = useQueryClient();
        const queryKey = prefix;
        return {
            useQuery: (id: string, options?: QueryServiceOptions<AxiosResponse<{ response: Product }>>) => useQuery(
                [queryKey, id],
                ({ signal }) => axios.get(`${prefix}/${id}`, { signal }),
                options
            ),
            invalidate: () => queryClient.invalidateQueries([queryKey]),
            queryKey
        }
    },
    store: () => {
        return {
            useMutation:
                (options?: MutationServiceOptions<never, any>) =>
                    useMutation((payload) => axios.post(`${prefix}`, payload), options),
        }
    },
    update: () => {
        return {
            useMutation:
                (options?: MutationServiceOptions<{ id: string, contnet: string, title: string }, any>) =>
                    useMutation((payload) => axios.put(`${prefix}/${payload.id}`, payload), options),
        }
    },
    destroy: () => {
        return {
            useMutation:
                (options?: MutationServiceOptions<string, any>) =>
                    useMutation((id) => axios.delete(`${prefix}/${id}`), options),
        }
    }
}


