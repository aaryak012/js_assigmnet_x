window.addEventListener('load', async function() {
    let passed = 0;
    const scoreEl = document.getElementById('pass-count');

    const tests = [
        { id: 'q1', run: () => { 
            const c = createCounter(); 
            return c() === 1 && c() === 2; 
        }},
        { id: 'q2', run: () => sumAll(1, 2, 3, 4) === 10 },
        { id: 'q3', run: () => {
            const u = { name: 'Ali', settings: { theme: 'dark' } };
            const res = getTheme(u);
            return res === 'dark';
        }},
        { id: 'q4', run: () => {
            const v = new Vehicle('Toyota');
            return v.make === 'Toyota' && typeof v.start === 'function';
        }},
        { id: 'q5', run: () => {
            const c = new Car('Ford');
            return c instanceof Vehicle && typeof c.drive === 'function';
        }},
        { id: 'q6', run: async () => await quickPromise() === "Success" },
        { id: 'q7', run: async () => {
            // Mocking fetch
            window.fetch = () => Promise.resolve({ json: () => Promise.resolve({ok: true}) });
            const res = await fetchData('test.com');
            return res.ok === true;
        }},
        { id: 'q9', run: () => {
            const user = createSecureUser({ age: 20 });
            try { user.age = -5; } catch(e) {}
            return user.age === 20;
        }},
        { id: 'q11', run: () => {
            const buf = createFullBuffer();
            return buf instanceof Uint8Array && buf[0] === 255;
        }},
        { id: 'q13', run: () => {
            const div = document.createElement('div');
            div.id = 'parent-box';
            const span = document.createElement('span');
            div.appendChild(span);
            return getParentId(span) === 'parent-box';
        }},
        { id: 'q15', run: () => getQueryUser('http://x.com?user=john') === 'john' },
        { id: 'q16', run: () => {
            saveToLocal('test_key', {a:1});
            return localStorage.getItem('test_key').includes('"a":1');
        }},
        { id: 'q17', run: () => typeof isBrowserOnline() === 'boolean' },
        { id: 'q20', run: () => {
            const str = '{"config": {"features": ["a", "target"]}}';
            return getSecondFeature(str) === 'target';
        }},
        { id: 'q24', run: () => {
            const o = { x: 1 };
            preventChanges(o);
            o.x = 2;
            return o.x === 1;
        }},
        { id: 'q25', run: () => {
            const list = [{name:'A'}, {name:'Bob'}];
            return findBob(list) === 1;
        }}
    ];

    // Simple runner for visual feedback
    for (const test of tests) {
        const box = document.getElementById(test.id);
        try {
            const success = await test.run();
            if (success) {
                box.classList.add('pass');
                passed++;
            } else {
                box.classList.add('fail');
            }
        } catch (e) {
            box.classList.add('fail');
        }
        scoreEl.innerText = passed;
    }
});
