// @flow
import React from 'react';
import classNames from 'classnames';
import iconTileStyles from './iconTile.scss';

type Props = {
    content: string,
    id: string,
    isSelected: boolean,
    onClick?: (id: string) => void,
};

/**
 * Replacement for Sulu core's IconCard (see IconAdapter.js): fixed-size grid tile instead of a flex-wrap card
 * with a variable-height title, so a few thousand icons line up cleanly instead of looking ragged.
 */
export default class IconTile extends React.PureComponent<Props> {
    handleClick = () => {
        if (this.props.onClick) {
            this.props.onClick(this.props.id);
        }
    };

    // a div with role="button" gets no keyboard activation from the browser, unlike a real button
    handleKeyDown = (event: SyntheticKeyboardEvent<HTMLElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
            return;
        }

        // the space key would otherwise scroll the overlay
        event.preventDefault();

        // a held key must not select and deselect the icon over and over
        if (!event.repeat) {
            this.handleClick();
        }
    };

    render() {
        const {id, content, isSelected} = this.props;

        return (
            <div
                aria-pressed={isSelected}
                className={classNames(iconTileStyles.tile, {[iconTileStyles.selected]: isSelected})}
                onClick={this.handleClick}
                onKeyDown={this.handleKeyDown}
                role="button"
                tabIndex="0"
                title={id}
            >
                <span className={iconTileStyles.icon} dangerouslySetInnerHTML={{__html: content}} />
                <span className={iconTileStyles.name}>{id}</span>
            </div>
        );
    }
}
