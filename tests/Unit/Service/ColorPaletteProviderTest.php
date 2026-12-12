<?php

declare(strict_types=1);

namespace Manuxi\SuluAdminExtrasBundle\Tests\Unit\Service;

use Manuxi\SuluAdminExtrasBundle\Service\ColorPaletteProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Contracts\Translation\TranslatorInterface;

class ColorPaletteProviderTest extends TestCase
{
    private function createProvider(): ColorPaletteProvider
    {
        $translator = $this->createMock(TranslatorInterface::class);
        $translator->method('trans')->willReturnArgument(0);

        return new ColorPaletteProvider($translator, [
            'event_types' => [
                'conference' => ['color' => '#6610f2'],
                'workshop' => ['color' => '#6f42c1', 'name' => 'app.workshop'],
            ],
        ]);
    }

    public function testKnownKeyReturnsItsColor(): void
    {
        $this->assertSame('#6f42c1', $this->createProvider()->getColor('event_types', 'workshop'));
    }

    public function testUnknownKeyReturnsTheFallbackNotTheFirstColor(): void
    {
        $provider = $this->createProvider();

        $this->assertSame('#cccccc', $provider->getColor('event_types', 'unknown'));
        $this->assertSame('#000000', $provider->getColor('event_types', 'unknown', '#000000'));
    }

    public function testUnknownPaletteReturnsTheFallback(): void
    {
        $this->assertSame('#123456', $this->createProvider()->getColor('missing', 'conference', '#123456'));
    }

    public function testDefaultValueIsStillTheFirstKey(): void
    {
        $this->assertSame('conference', $this->createProvider()->getDefaultValue('event_types'));
    }
}
