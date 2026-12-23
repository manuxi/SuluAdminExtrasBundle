<?php

declare(strict_types=1);

namespace Manuxi\SuluAdminExtrasBundle\Tests\Unit\Icon;

use Manuxi\SuluAdminExtrasBundle\Content\Type\IconSelectionPropertyResolver;
use Manuxi\SuluAdminExtrasBundle\Icon\IconSetResolver;
use Manuxi\SuluAdminExtrasBundle\Tests\Unit\FakeIconProvider;
use Manuxi\SuluAdminExtrasBundle\Twig\IconSelectionTwigExtension;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\FileLocator;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Loader\YamlFileLoader;
use Symfony\Contracts\Service\ResetInterface;

class IconSetResolverTest extends TestCase
{
    private FakeIconProvider $provider;

    private IconSetResolver $resolver;

    protected function setUp(): void
    {
        $this->provider = new FakeIconProvider();
        $this->resolver = new IconSetResolver(
            ['first' => 'svg://first-folder', 'second' => 'svg://second-folder'],
            ['svg' => $this->provider],
        );
    }

    public function testLoadsASetOnlyOnce(): void
    {
        $this->assertTrue($this->resolver->iconExists('first', 'house'));
        $this->assertSame(
            '<svg viewBox="0 0 16 16"><path d="M2 3"/></svg>',
            $this->resolver->resolveContent('first', 'house'),
        );
        $this->assertNotNull($this->resolver->resolveContent('first', 'calendar-heart'));
        $this->assertNull($this->resolver->resolveContent('first', 'does-not-exist'));

        $this->assertSame(['first-folder'], $this->provider->requestedPaths);
    }

    public function testPropertyResolverAndTwigShareTheLoadedSet(): void
    {
        $content = (new IconSelectionPropertyResolver($this->resolver))
            ->resolve('house', 'de', ['icon_set' => 'first'])
            ->getContent();
        $html = (new IconSelectionTwigExtension($this->resolver))->renderIcon($content);

        $this->assertStringContainsString('<path d="M2 3"/>', $html);
        $this->assertSame(['first-folder'], $this->provider->requestedPaths);
    }

    public function testKeepsSetsApart(): void
    {
        $this->resolver->resolveContent('first', 'house');
        $this->resolver->resolveContent('second', 'house');
        $this->resolver->resolveContent('second', 'house');

        $this->assertSame(['first-folder', 'second-folder'], $this->provider->requestedPaths);
    }

    public function testResetLoadsTheSetAgain(): void
    {
        $this->resolver->resolveContent('first', 'house');
        $this->resolver->reset();
        $this->resolver->resolveContent('first', 'house');

        $this->assertSame(['first-folder', 'first-folder'], $this->provider->requestedPaths);
    }

    public function testUnknownSetAsksNoProvider(): void
    {
        $this->assertNull($this->resolver->resolveContent('unknown', 'house'));
        $this->assertSame([], $this->provider->requestedPaths);
    }

    public function testProvidersFromAnIteratorStayUsableForASecondSet(): void
    {
        // the container passes a tagged iterator, not an array
        $resolver = new IconSetResolver(
            ['first' => 'svg://first-folder', 'second' => 'svg://second-folder'],
            new \ArrayIterator(['svg' => $this->provider]),
        );

        $this->assertTrue($resolver->iconExists('first', 'house'));
        $this->assertTrue($resolver->iconExists('second', 'house'));
    }

    public function testServiceIsResetBetweenRequests(): void
    {
        $container = new ContainerBuilder();
        $loader = new YamlFileLoader($container, new FileLocator(__DIR__ . '/../../../src/Resources/config'));
        $loader->load('services.yaml');

        $tags = $container->getDefinition(IconSetResolver::class)->getTag('kernel.reset');

        $this->assertSame([['method' => 'reset']], $tags);
        $this->assertInstanceOf(ResetInterface::class, $this->resolver);
    }
}
