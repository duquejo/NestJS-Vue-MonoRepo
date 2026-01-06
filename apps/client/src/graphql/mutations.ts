import gql from 'graphql-tag';
import { TODOS_DETAILS_FRAGMENT } from './queries';

export const TODOS_ADD = gql`
    mutation Create($createInput: CreateInput!) {
        create(createInput: $createInput) {
            ...TodoDetails
        }
    }
    ${TODOS_DETAILS_FRAGMENT}
`;

export const TODOS_UPDATE = gql`
    mutation Update($updateInput: UpdateInput!) {
        update(updateInput: $updateInput) {
            ...TodoDetails
        }
    }
    ${TODOS_DETAILS_FRAGMENT}
`;

export const TODOS_REMOVE = gql`
    mutation Remove($removeInput: Int!) {
       remove(id: $removeInput) {
            ...TodoDetails
       }
    }
    ${TODOS_DETAILS_FRAGMENT}
`;