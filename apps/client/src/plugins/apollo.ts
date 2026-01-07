import { DefaultApolloClient } from '@vue/apollo-composable';
import type { App } from 'vue';
import {
    ApolloClient,
    createHttpLink,
    InMemoryCache,
} from '@apollo/client/core';

const httpLink = createHttpLink({
    uri: '/api/graphql',
});

const cache = new InMemoryCache({
    typePolicies: {
        Query: {
            fields: {
                todos: {
                    merge(_ = [], incoming: any[]) {
                        return incoming;
                    },
                }
            }
        }
    }
});

const apolloClient = new ApolloClient({
    link: httpLink,
    cache,
});

export const apolloPlugin = {
    install(app: App) {
        app.provide(DefaultApolloClient, apolloClient);
    },
};

export { apolloClient };