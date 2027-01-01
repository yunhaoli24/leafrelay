import { describe, expect, it, vi } from 'vitest';
import { RemoteProject, type RemoteProjectTransport } from '../src/sync/remoteProject';

describe('RemoteProject.write', () => {
    it('includes a leading UTF-8 BOM in the document update', async () => {
        const applyOtUpdate = vi.fn();
        const transport = {
            socket: {
                joinProject: async () => ({
                    members: [],
                    rootFolder: [{ _id: 'root', docs: [{ _id: 'doc', name: 'sample.csv' }] }],
                }),
                updateEventHandlers: vi.fn(),
                joinDoc: async () => ({ version: 1, docLines: ['name,value'] }),
                applyOtUpdate,
            },
        } as unknown as RemoteProjectTransport;
        const project = new RemoteProject('https://example.test', 'project', '', transport);
        await project.connect();

        await project.write('/sample.csv', new TextEncoder().encode('\uFEFFname,value'));

        expect(applyOtUpdate).toHaveBeenCalledWith('doc', expect.objectContaining({ op: [{ p: 0, i: '\uFEFF' }] }));
    });
});
