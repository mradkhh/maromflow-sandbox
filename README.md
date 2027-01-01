# maromflow-sandbox
Throwaway repo for maromflow live checks

## Number library

```js
import { clamp, average, clampedAverage } from './src/index.js';

clamp(15, 0, 10); // 10
average([1, 2, 3, 4]); // 2.5
clampedAverage([1, 2, 9], 0, 5); // 4
```
