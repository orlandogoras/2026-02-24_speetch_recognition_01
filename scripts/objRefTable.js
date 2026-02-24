const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.SpeechRecognition,
		C3.Plugins.Text,
		C3.Plugins.UserMedia,
		C3.Plugins.Button,
		C3.Plugins.Sprite,
		C3.Plugins.Arr,
		C3.Plugins.Touch,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.UserMedia.Acts.RequestMic,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Plugins.Arr.Acts.SetX,
		C3.Plugins.UserMedia.Cnds.OnApproved,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.Plugins.SpeechRecognition.Acts.RequestSpeechRecognition,
		C3.Plugins.SpeechRecognition.Cnds.OnSpeechRecognitionEnd,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.SpeechRecognition.Exps.FinalTranscript,
		C3.Plugins.System.Exps.lowercase,
		C3.Plugins.System.Exps.replace,
		C3.Plugins.Arr.Cnds.Contains,
		C3.Plugins.System.Cnds.Else,
		C3.Plugins.SpeechRecognition.Cnds.OnSpeechRecognitionStart,
		C3.Plugins.SpeechRecognition.Cnds.IsRecognisingSpeech
	];
};
self.C3_JsPropNameTable = [
	{ReconocimientoDeVoz: 0},
	{text_speetch: 0},
	{Multimedia: 0},
	{text_microphoneAccess: 0},
	{btn_speaking: 0},
	{sprite_weapon: 0},
	{array_weapon: 0},
	{ControlTáctil: 0},
	{selected_weapon: 0}
];

self.InstanceType = {
	ReconocimientoDeVoz: class extends self.IInstance {},
	text_speetch: class extends self.ITextInstance {},
	Multimedia: class extends self.IWorldInstance {},
	text_microphoneAccess: class extends self.ITextInstance {},
	btn_speaking: class extends self.IButtonInstance {},
	sprite_weapon: class extends self.ISpriteInstance {},
	array_weapon: class extends self.IArrayInstance {},
	ControlTáctil: class extends self.IInstance {}
}