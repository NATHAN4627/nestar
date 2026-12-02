const { dirname, relative, sep } = require('node:path');
const ts = require('typescript');

const emittedExtensions = {
	'.ts': '.js',
	'.mts': '.mjs',
	'.cts': '.cjs',
};

exports.after = (_options, program) => {
	const compilerOptions = program.getCompilerOptions();

	return (context) => (sourceFile) => {
		function rewriteSpecifier(specifier) {
			if (!ts.isStringLiteralLike(specifier) || !/^\.\.?\//.test(specifier.text)) {
				return specifier;
			}

			const { resolvedModule } = ts.resolveModuleName(specifier.text, sourceFile.fileName, compilerOptions, ts.sys);
			const extension = emittedExtensions[resolvedModule?.extension];
			if (!extension) {
				return specifier;
			}

			const resolvedPath = relative(dirname(sourceFile.fileName), resolvedModule.resolvedFileName).split(sep).join('/');
			const outputPath = resolvedPath.slice(0, -resolvedModule.extension.length) + extension;
			const importPath = outputPath.startsWith('../') ? outputPath : `./${outputPath}`;
			return importPath === specifier.text ? specifier : context.factory.createStringLiteral(importPath);
		}

		function visit(node) {
			let specifier;
			if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
				specifier = node.moduleSpecifier;
			} else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
				specifier = node.arguments[0];
			}

			return ts.visitEachChild(
				node,
				(child) => (child === specifier ? rewriteSpecifier(child) : visit(child)),
				context,
			);
		}

		return ts.visitNode(sourceFile, visit);
	};
};
