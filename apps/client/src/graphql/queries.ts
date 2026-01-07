import gql from 'graphql-tag';

export const TODOS_DETAILS_FRAGMENT = gql`
    fragment TodoDetails on Todo {
        id
        description
        done
    }
`;

export const TODOS = gql`
  query Todos {
    todos {
      ...TodoDetails
    }
  }
  ${TODOS_DETAILS_FRAGMENT}
`;

export const TODOS_AGGREGATION_STATS = gql`
  query TodosAggregationStats {
    completed
    pending
    total
    todos {
      ...TodoDetails
    }
  }
  ${TODOS_DETAILS_FRAGMENT}
`;