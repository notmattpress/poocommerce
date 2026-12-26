#!/usr/bin/env bash
set -euo pipefail

bash tasks/build-package.sh
mirror=$(cat build/mirrors.txt)
cd build
fixture=$(mktemp -d "$PWD/consumer.XXXXXX")
trap 'rm -rf -- "$fixture"' EXIT
cd "$fixture"
locked_packages=$(
	php <<'PHP'
<?php
$lock = json_decode( file_get_contents( '../../composer.lock' ), true, 512, JSON_THROW_ON_ERROR );
echo json_encode( $lock['packages'], JSON_THROW_ON_ERROR );
PHP
)
cat > composer.json <<JSON
{
	"repositories": [
		{
			"type": "path",
			"url": "../$mirror",
			"options": {
				"symlink": false,
				"versions": { "poocommerce/extension-changelogger": "dev-local" }
			}
		},
		{
			"type": "package",
			"package": $locked_packages
		},
		{ "packagist.org": false }
	],
	"require": { "poocommerce/extension-changelogger": "dev-local" }
}
JSON
composer install --no-interaction --no-dev --no-plugins --no-scripts --prefer-dist
php <<'PHP'
<?php
require "vendor/autoload.php";
foreach ( [
	Automattic\PooCommerce\ExtensionTools\Changelogger\Changelog_Entry::class,
	Automattic\PooCommerce\ExtensionTools\Changelogger\Changelog_Formatter::class,
	Automattic\PooCommerce\ExtensionTools\Testing\Test_Bootstrap::class,
] as $class ) {
	if ( ! class_exists( $class ) ) {
		throw new RuntimeException( "Missing $class in distribution" );
	}
}
PHP
