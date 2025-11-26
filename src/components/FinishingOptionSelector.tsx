import { useState } from 'react';
import { X, Eye, FileCheck, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface FinishingSubOption {
  id: string;
  name: string;
  imageUrl: string;
}

interface FinishingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  subOptions?: FinishingSubOption[];
}

interface FinishingSelection {
  id: string;
  type: string;
  side: string;
  detail: string;
}

interface Props {
  options: FinishingOption[];
  selections: FinishingSelection[];
  onChange: (selections: FinishingSelection[]) => void;
  onImageDetail: (url: string, name: string) => void;
}

function SingleFinishingOption({ 
  selection, 
  options, 
  onUpdate, 
  onRemove, 
  onImageClick 
}: { 
  selection: FinishingSelection;
  options: FinishingOption[];
  onUpdate: (field: 'type' | 'side' | 'detail', value: string) => void;
  onRemove: () => void;
  onImageClick: (imageUrl: string, title: string) => void;
}) {
  const selectedOption = options.find(opt => opt.id === selection.type);
  const [showSubOptions, setShowSubOptions] = useState(false);

  const handleGuideDownload = (finishingType: string) => {
    toast.success(`${finishingType} 작업 파일 가이드 다운로드가 시작됩니다.`);
  };

  const handleTemplateDownload = (finishingType: string) => {
    toast.success(`${finishingType} 작업 파일 템플릿 다운로드가 시작됩니다.`);
  };

  return (
    <div className="border-2 border-slate-200 rounded-xl p-4 bg-white relative">
      {/* 제거 버튼 */}
      <button
        onClick={onRemove}
        className="absolute top-2 right-2 p-1 hover:bg-red-50 rounded-full transition-colors"
      >
        <X className="w-4 h-4 text-red-500" />
      </button>

      <div className="space-y-4">
        {/* 후가공 종류 선택 */}
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-2 block">후가공 종류</Label>
          <Select value={selection.type} onValueChange={(value) => {
            onUpdate('type', value);
            onUpdate('detail', ''); // reset detail when type changes
            setShowSubOptions(false);
          }}>
            <SelectTrigger className="w-full border-slate-200">
              <SelectValue placeholder="후가공 종류를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.name} (+{option.price.toLocaleString()}원)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 선택한 후가공이 있으면 */}
        {selectedOption && (
          <>
            {/* 면 선택 - 귀도리가 아닐 때만 표시 */}
            {selectedOption.id !== 'rounded' && (
              <div>
                <Label className="text-sm font-medium text-slate-700 mb-2 block">적용 위치</Label>
                <RadioGroup value={selection.side} onValueChange={(value) => onUpdate('side', value)}>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center space-x-2 border border-slate-200 rounded-lg px-3 py-2 hover:border-amber-400 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                      <RadioGroupItem value="front" id={`${selection.id}-front`} />
                      <Label htmlFor={`${selection.id}-front`} className="cursor-pointer text-sm">앞면만</Label>
                    </div>
                    <div className="flex items-center space-x-2 border border-slate-200 rounded-lg px-3 py-2 hover:border-amber-400 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                      <RadioGroupItem value="back" id={`${selection.id}-back`} />
                      <Label htmlFor={`${selection.id}-back`} className="cursor-pointer text-sm">뒷면만</Label>
                    </div>
                    <div className="flex items-center space-x-2 border border-slate-200 rounded-lg px-3 py-2 hover:border-amber-400 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-50">
                      <RadioGroupItem value="both" id={`${selection.id}-both`} />
                      <Label htmlFor={`${selection.id}-both`} className="cursor-pointer text-sm">양면</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* 세부 옵션 선택 */}
            {selectedOption.subOptions && selectedOption.subOptions.length > 0 && (
              <div>
                <Label className="text-sm font-medium text-slate-700 mb-2 block">세부 옵션</Label>
                
                {!showSubOptions && !selection.detail && (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-amber-400 text-amber-600 hover:bg-amber-50"
                    onClick={() => setShowSubOptions(true)}
                  >
                    옵션 선택하기
                  </Button>
                )}

                {(showSubOptions || selection.detail) && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {selectedOption.subOptions.map((subOpt) => (
                      <div
                        key={subOpt.id}
                        className={`relative border-2 rounded-lg p-2 cursor-pointer transition-all ${
                          selection.detail === subOpt.id
                            ? 'border-amber-500 bg-amber-50 shadow-md'
                            : 'border-slate-200 hover:border-amber-300'
                        }`}
                        onClick={() => onUpdate('detail', subOpt.id)}
                      >
                        <ImageWithFallback
                          src={subOpt.imageUrl}
                          alt={subOpt.name}
                          className="w-full h-20 object-cover rounded-md mb-2 ring-1 ring-slate-200"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onImageClick(subOpt.imageUrl, subOpt.name);
                          }}
                          className="absolute top-3 right-3 p-1.5 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all"
                        >
                          <Eye className="w-3 h-3 text-slate-600" />
                        </button>
                        <p className="text-xs text-center font-medium text-slate-700">{subOpt.name}</p>
                        {selection.detail === subOpt.id && (
                          <div className="absolute top-1 left-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 작업 파일 다운로드 버튼들 */}
            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="default"
                size="sm"
                className="flex-1 text-xs bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
                onClick={() => handleGuideDownload(selectedOption.name)}
              >
                <FileCheck className="w-3 h-3 mr-1" />
                작업 파일 가이드
              </Button>
              <Button
                type="button"
                variant="default"
                size="sm"
                className="flex-1 text-xs bg-amber-500 hover:bg-amber-600 text-white shadow-sm"
                onClick={() => handleTemplateDownload(selectedOption.name)}
              >
                <Download className="w-3 h-3 mr-1" />
                작업 파일 템플릿
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function FinishingOptionSelector({ options, selections, onChange, onImageDetail }: Props) {
  const handleUpdate = (index: number, field: 'type' | 'side' | 'detail', value: string) => {
    const newSelections = [...selections];
    newSelections[index][field] = value;
    onChange(newSelections);
  };

  const handleRemove = (index: number) => {
    const newSelections = selections.filter((_, i) => i !== index);
    onChange(newSelections);
  };

  return (
    <div className="space-y-4">
      {selections.map((selection, index) => (
        <SingleFinishingOption
          key={selection.id}
          selection={selection}
          options={options}
          onUpdate={(field, value) => handleUpdate(index, field, value)}
          onRemove={() => handleRemove(index)}
          onImageClick={onImageDetail}
        />
      ))}
    </div>
  );
}