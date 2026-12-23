// @flow
import React from 'react';
import {createEvent, fireEvent, render, screen} from '@testing-library/react';
import IconTile from '../../../../src/Resources/js/components/IconTile/IconTile';

const content = '<svg viewBox="0 0 16 16"><path d="M1 2"/></svg>';

const renderTile = (props = {}) => {
    const onClick = jest.fn();
    render(<IconTile content={content} id="house" isSelected={false} onClick={onClick} {...props} />);

    return {onClick, tile: screen.getByRole('button')};
};

const pressKey = (tile, key, options = {}) => {
    const event = createEvent.keyDown(tile, {key, ...options});
    fireEvent(tile, event);

    return event;
};

describe('IconTile', () => {
    test('can be reached with the tab key', () => {
        const {tile} = renderTile();

        expect(tile).toHaveAttribute('tabindex', '0');
    });

    test('selects on click', () => {
        const {onClick, tile} = renderTile();

        fireEvent.click(tile);

        expect(onClick).toHaveBeenCalledWith('house');
    });

    test.each([['Enter'], [' ']])('selects with the "%s" key, like a click', (key) => {
        const {onClick, tile} = renderTile();

        const event = pressKey(tile, key);

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onClick).toHaveBeenCalledWith('house');
        // keeps the space key from scrolling the overlay
        expect(event.defaultPrevented).toBe(true);
    });

    test('ignores a held key but still keeps it from scrolling', () => {
        const {onClick, tile} = renderTile();

        const event = pressKey(tile, ' ', {repeat: true});

        expect(onClick).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(true);
    });

    test.each([['Tab'], ['Escape'], ['a'], ['ArrowDown']])('leaves the "%s" key alone', (key) => {
        const {onClick, tile} = renderTile();

        const event = pressKey(tile, key);

        expect(onClick).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(false);
    });

    test('does not fail without a click handler', () => {
        const {tile} = renderTile({onClick: undefined});

        expect(() => pressKey(tile, 'Enter')).not.toThrow();
    });

    test('tells screen readers whether the icon is selected', () => {
        const {tile} = renderTile({isSelected: true});

        expect(tile).toHaveAttribute('aria-pressed', 'true');
    });
});
