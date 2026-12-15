import { EventEmitter } from './EventEmitter';

export const obj = {
    count: 0,
    handleClick: null,

    subscribe() {
        this.handleClick = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this.handleClick);
    },

    unsubscribe() {
        EventEmitter.off('click', this.handleClick);
    },
};

export const obj1 = {
    first(...args) {
        return this.second(...args.reverse());
    },
    second() {},
};
