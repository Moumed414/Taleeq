export type LearningAssetId = 'koodi' | 'word-card' | 'level-step' | 'book' | 'pencil' | 'headphones' | 'microphone' | 'speech-bubble' | 'certificate';
export interface LearningAsset {
  id: LearningAssetId;
  url: string;
  scale: number;
  position: [number, number, number];
  rotation: [number, number, number];
  animations: string[];
  poster: string;
}
const define = (id: LearningAssetId, animations: string[] = []): LearningAsset => ({
  id, url: `/models/${id}.glb`, scale: 1, position: [0, 0, 0], rotation: [0, 0, 0],
  animations, poster: id === 'koodi' ? '/assets/images/cody.svg' : `/assets/posters/${id}.svg`
});
export const learningAssets: Record<LearningAssetId, LearningAsset> = {
  koodi: define('koodi', ['idle', 'wave', 'point', 'celebrate']),
  'word-card': define('word-card'), 'level-step': define('level-step'),
  book: define('book'), pencil: define('pencil'), headphones: define('headphones'),
  microphone: define('microphone'), 'speech-bubble': define('speech-bubble'), certificate: define('certificate')
};

