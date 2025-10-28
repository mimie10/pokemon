co-pilot:
when I asked co-pilot to provide suggestions to refactor/improve App.tsx, one of the 'Well' items was: 'Good separation of styles using `styled-components`" which is fine, but I expected also to get a suggestion of moving the styles out of the logic to a different file, in order to easily maintain scalability, readability and apply Separation of concern principle.

it didn't mention that better to refactor the conditional rendering to avoid code duplication and redundant DOM nodes, which is so important. instead, it provided other suggestions to improve, which are less important, e.g., handle empty pokemon list.

suggested to debounce Refresh button in order to prevent rapid clicks which triggers multiple fetches. I think this approach is not so efficient, since when user clicks on the button only once, the API will be invoked just after few milliseconds and not immediately. I think that better approach is to disable the button right after the click along with showing a loader, call the API, and realease the disabled when getting the API response, instead of use the debounce.
