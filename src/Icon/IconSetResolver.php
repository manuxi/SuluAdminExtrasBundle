<?php

declare(strict_types=1);

namespace Manuxi\SuluAdminExtrasBundle\Icon;

use Sulu\Bundle\AdminBundle\Icon\IconProviderInterface;
use Symfony\Contracts\Service\ResetInterface;

final class IconSetResolver implements ResetInterface
{
    /**
     * Icon set name => icon id => SVG content. Filled once per set and request, because a set holds up to a few
     * thousand icons and templates ask for them one by one.
     *
     * @var array<string, array<string, string>|null>
     */
    private array $icons = [];

    /**
     * @param array<string, string> $iconSets
     * @param iterable<string, IconProviderInterface> $iconProviders
     */
    public function __construct(
        private readonly array $iconSets,
        private readonly iterable $iconProviders,
    ) {}

    public function resolveContent(string $iconSet, string $name): ?string
    {
        $this->icons[$iconSet] ??= $this->loadIcons($iconSet);

        return $this->icons[$iconSet][$name] ?? null;
    }

    public function iconExists(string $iconSet, string $name): bool
    {
        return null !== $this->resolveContent($iconSet, $name);
    }

    /**
     * Called by the "kernel.reset" tag, so a long-running worker picks up changed icon sets with the next request.
     */
    public function reset(): void
    {
        $this->icons = [];
    }

    /**
     * @return array<string, string>|null null for an unknown set or provider, which is not remembered
     */
    private function loadIcons(string $iconSet): ?array
    {
        $definition = $this->iconSets[$iconSet] ?? null;

        if (null === $definition) {
            return null;
        }

        [$provider, $path] = \array_pad(\explode('://', $definition, 2), 2, '');
        $providers = $this->iconProviders instanceof \Traversable
            ? \iterator_to_array($this->iconProviders)
            : $this->iconProviders;

        if (!isset($providers[$provider])) {
            return null;
        }

        $icons = [];
        foreach ($providers[$provider]->getIcons($path) as $icon) {
            $icons[$icon['id']] ??= $icon['content'];
        }

        return $icons;
    }
}
