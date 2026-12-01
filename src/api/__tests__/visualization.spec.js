import { apiSaveVisualization } from '../visualization.js'

describe('apiSaveVisualization', () => {
    const dataEngine = { mutate: jest.fn() }

    // the api replaces translations and sharing with what the payload
    // carries, unless told to skip them
    const params = { skipTranslation: 'true', skipSharing: 'true' }

    beforeEach(() => {
        dataEngine.mutate.mockClear()
    })

    it('creates a visualization that has no id', () => {
        const visualization = { name: 'New chart' }

        apiSaveVisualization(dataEngine, visualization)

        expect(dataEngine.mutate).toHaveBeenCalledWith({
            type: 'create',
            resource: 'visualizations',
            data: visualization,
            params,
        })
    })

    it('updates a visualization that has an id', () => {
        const visualization = { id: 'vis1', name: 'Saved chart' }

        apiSaveVisualization(dataEngine, visualization)

        expect(dataEngine.mutate).toHaveBeenCalledWith({
            type: 'update',
            resource: 'visualizations',
            id: 'vis1',
            data: visualization,
            params,
        })
    })
})
