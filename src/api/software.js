import api from './volumes'; // Reuse the established axios instance

export const fetchSoftwareVersions = () => {
    return api.get('api/v1/software/versions');
};

export const applySoftwareUpdate = (version) => {
    return api.post('api/v1/software/apply', { version });
};

/**
 * Download software from a URL or Network Share
 * @param {Object} params - { method: 'url'|'share', path: string }
 */
// test 3009 QX-431 (F-083): the page posted to api/v1/software/download/url|share, which does not exist (404); the fetch is
// api/v1/software/update: a URL is an http source; a share path \\server\share\file is cifs, host:/dir/file is nfs
export const downloadSoftware = (params) => {
    const path = String(params.path || '').trim();
    if (params.method === 'url') {
        return api.post('api/v1/software/update', { 'source-type': 'http', source: path });
    }
    const smb = path.match(/^\\\\([^\\]+)\\([^\\]+)\\(.+)$/);
    if (smb) {
        return api.post('api/v1/software/update', { 'source-type': 'cifs', source: smb[1], location: smb[2], version: smb[3] });
    }
    const nfs = path.match(/^([^:]+):(\/.*)\/([^/]+)$/);
    if (nfs) {
        return api.post('api/v1/software/update', { 'source-type': 'nfs', source: nfs[1], location: nfs[2].replace(/^\//, ''), version: nfs[3] });
    }
    return api.post('api/v1/software/update', { 'source-type': 'local', source: path });
};
