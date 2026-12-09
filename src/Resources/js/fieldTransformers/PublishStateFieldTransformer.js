// @flow
import React from 'react';
import { translate } from 'sulu-admin-bundle/utils';
import publishStateFieldTransformerStyles from './PublishStateFieldTransformer.scss';
import type { Node } from 'react';

class PublishStateFieldTransformer {
    config: Object;

    constructor(config: Object = {}) {
        this.config = {
            enabled: true,
            enable_offset: false,
            offset_width: 28,
            draft_color: null,
            published_color: null,
            not_published_color: null,
            ...config,
        };
    }

    // Configured colors as CSS variables; without one the SCSS keeps Sulu's colors.
    colorVariables(): { [string]: string } {
        const variables = {};
        const colors = {
            '--publish-state-draft': this.config.draft_color,
            '--publish-state-published': this.config.published_color,
            '--publish-state-not-published': this.config.not_published_color,
        };

        Object.keys(colors).forEach((name) => {
            if (colors[name]) {
                variables[name] = colors[name];
            }
        });

        return variables;
    }

    transform(value: *, parameters: { [string]: any }, context: Object): Node {
        // Switched off: no dots, Sulu's own indicator stays visible.
        if (this.config.enabled === false) {
            return null;
        }

        const styles = publishStateFieldTransformerStyles;

        let publishedState = value;
        let livePublished = context?.livePublished;
        let workflowPlace = context?.workflowPlace;
        let ghostLocale = context?.ghostLocale;

        if (value && typeof value === 'object' && 'publishedState' in value) {
            publishedState = value.publishedState;
            livePublished = value.livePublished;
            workflowPlace = value.workflowPlace;
        } else {
            const mobxValues = context?.$mobx?.values;
            publishedState = mobxValues?.publishedState?.value ?? context?.publishedState ?? value;
            livePublished = mobxValues?.livePublished?.value ?? context?.livePublished;
            workflowPlace = mobxValues?.workflowPlace?.value ?? context?.workflowPlace;
            ghostLocale = mobxValues?.ghostLocale?.value ?? context?.ghostLocale;
        }

        let isPublished = publishedState === true || publishedState === 'published' || workflowPlace === 'published';
        let isDraft = livePublished && (publishedState === false || publishedState === 'draft' || workflowPlace === 'draft');

        // Stronger workflowPlace check to avoid false positives when publishedState is boolean true but it's actually a draft
        if (workflowPlace === 'draft') {
            isDraft = true;
            isPublished = false;
        }

        let labelKey = 'sulu_admin_extras.not_published';
        if (isDraft) {
            labelKey = 'sulu_admin_extras.draft';
        } else if (isPublished) {
            labelKey = 'sulu_admin_extras.published';
        }
        const label = translate(labelKey);

        const needsOffset = this.config.enable_offset && !ghostLocale;
        const containerClass = needsOffset
            ? `${styles.stateIndicator} ${styles.withOffset}`
            : styles.stateIndicator;
        const style = {
            ...this.colorVariables(),
            ...(needsOffset ? {'--offset-width': `${this.config.offset_width}px`} : {}),
        };
        const containerStyle = Object.keys(style).length > 0 ? style : undefined;

        if (isDraft) {
            return (
                <span className={containerClass} style={containerStyle} title={label} data-admin-extras-indicator="publish">
                    <span className={`${styles.stateDot} ${styles.published}`} />
                    <span className={`${styles.stateDot} ${styles.draft}`} />
                </span>
            );
        }

        const colorClass = isPublished ? styles.published : styles.unpublished;

        return (
            <span className={containerClass} style={containerStyle} title={label} data-admin-extras-indicator="publish">
                <span className={`${styles.stateDot} ${colorClass}`} />
            </span>
        );
    }
}

export default PublishStateFieldTransformer;