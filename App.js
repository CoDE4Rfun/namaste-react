const mainEle = React.createElement('div', { id: 'parent' }, [
	React.createElement('div', { id: 'child1' }, [
		React.createElement('h1', { id: 'heading1' }, 'This is h1'),
		React.createElement('h2', { id: 'heading2' }, 'This is heading 2'),
	]),
	React.createElement('div', { id: 'child2' }, [
		React.createElement('h1', { id: 'heading_1' }, 'This is heading 1'),
		React.createElement('h2', { id: 'heading_2' }, 'This is heading 2'),
	]),
]);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(mainEle);
