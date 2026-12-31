import MeshGradient from '../index';
import 'jest-canvas-mock';
import 'jest-webgl-canvas-mock';

test('create new Mesh Gradient', () => {
  const newCanvas = document.createElement('canvas');
  newCanvas.width = 800;
  newCanvas.height = 600;
  newCanvas.id = 'my-canvas';
  const colors = ['#fff', '#fff', '#fff', '#fff'];
  document.body.appendChild(newCanvas);

  const meshGradient = new MeshGradient();
  expect(meshGradient).not.toBe(undefined);
  const capture = jest.spyOn(newCanvas, 'toDataURL').mockReturnValue('data:image/png;base64,AA==');
  expect(() => meshGradient.toDataURL()).toThrow(/initGradient/);
  expect(meshGradient.initGradient('#my-canvas', colors)).not.toBe(undefined);
  expect(meshGradient.toDataURL()).toBe('data:image/png;base64,AA==');
  expect(capture).toHaveBeenCalledWith('image/png');
});
