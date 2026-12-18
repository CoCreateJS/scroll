module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/scroll",
                "pathname": "/docs/scroll/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "scroll",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};