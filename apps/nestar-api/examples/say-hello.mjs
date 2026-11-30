const port = process.env.PORT_API ?? 3000;

const response = await fetch(`http://localhost:${port}/graphql`, {
	method: 'POST',
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify({ query: 'query { sayHello }' }),
});

const { data, errors } = await response.json();

if (!response.ok || errors?.length) {
	throw new Error(errors?.[0]?.message ?? `HTTP ${response.status}`);
}

console.log(data.sayHello);
